"use strict";

const fs = require("node:fs");
const duaSource = fs.readFileSync("dua.js", "utf8");
const htmlSource = fs.readFileSync("index.html", "utf8");
const blocks = [...duaSource.matchAll(/^  ([A-Za-z0-9_]+): \{([\s\S]*?)^  \},?$/gm)];

const sources = [];
const audio = [];
for (const [, id, body] of blocks) {
  const title = body.match(/title:\s*"([^"]+)"/)?.[1] || id;
  const source = body.match(/source:\s*"([^"]+)"/)?.[1];
  const audioUrl = body.match(/audio:\s*"([^"]*)"/)?.[1];
  if (source) sources.push({ title, url: source });
  if (audioUrl) audio.push({ title, url: audioUrl });
}

const reciters = [...htmlSource.matchAll(/<option value="(ar\.[^"]+)"/g)].map(match => match[1]);
const quranSamples = reciters.map(reciter => {
  const bitrate = reciter === "ar.sudais" ? 192 : 128;
  return {
    title: "نمونه قرائت قرآن — " + reciter + " (" + bitrate + " kbps)",
    url: "https://cdn.islamic.network/quran/audio/" + bitrate + "/" + reciter + "/1.mp3"
  };
});
audio.push(...quranSamples);

if (!sources.length || !audio.length || reciters.length !== 4) {
  throw new Error("Could not extract prayer source/audio URLs from dua.js");
}

async function probe(url, method, headers = {}) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, {
        method,
        headers,
        redirect: "follow",
        signal: AbortSignal.timeout(30000)
      });
      const result = {
        ok: response.ok,
        status: response.status,
        type: (response.headers.get("content-type") || "").split(";")[0].toLowerCase(),
        finalUrl: response.url,
        attempts: attempt
      };
      if (response.body) await response.body.cancel().catch(() => {});
      if (result.ok || response.status < 500) return result;
      lastError = { ok: false, status: response.status, type: result.type, attempts: attempt };
    } catch (error) {
      lastError = { ok: false, error: error.name + ": " + error.message, attempts: attempt };
    }
    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, attempt * 1500));
  }
  return lastError || { ok: false, error: "Unknown request failure" };
}

async function check(item, kind) {
  let result = kind === "audio"
    ? await probe(item.url, "HEAD")
    : await probe(item.url, "GET", { Range: "bytes=0-0" });

  const looksLikeAudio = (type) =>
    type.startsWith("audio/") || type === "application/octet-stream";

  if (kind === "audio" && (!result.ok || !looksLikeAudio(result.type))) {
    const fallback = await probe(item.url, "GET", { Range: "bytes=0-0" });
    if (fallback.ok && looksLikeAudio(fallback.type)) result = fallback;
    else if (!result.ok || !result.type) result = fallback;
  }

  const blocked = [401, 403, 429].includes(result.status);
  const valid = result.ok && (kind !== "audio" || looksLikeAudio(result.type));
  return { kind, title: item.title, url: item.url, valid, blocked, ...result };
}

async function pool(items, kind, limit = 4) {
  const results = [];
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await check(items[index], kind);
    }
  });
  await Promise.all(workers);
  return results;
}

(async () => {
  const results = [
    ...(await pool(sources, "source")),
    ...(await pool(audio, "audio"))
  ];
  const lines = [
    "## External media/source availability check",
    "",
    "This checks HTTP reachability and response type only. It does not prove that audio plays correctly, matches the displayed recitation, or is licensed for redistribution.",
    "",
    "| Type | Item | Result | HTTP | Content type |",
    "|---|---|---:|---:|---|",
    ...results.map(r => `| ${r.kind} | ${r.title.replaceAll("|", "\\|")} | ${r.valid ? "reachable" : r.blocked ? "host blocked automated probe" : "needs review"} | ${r.status ?? "—"} | ${r.type || "unknown"} |`),
    "",
    `Checked ${sources.length} text-source links, ${audio.length - quranSamples.length} dua audio links, and ${quranSamples.length} Quran reciter samples. ${results.filter(r => r.valid).length} reachable, ${results.filter(r => r.blocked).length} blocked to automated probes, ${results.filter(r => !r.valid && !r.blocked).length} need review.`
  ];
  const report = lines.join("\n");
  console.log(report);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + "\n");
  }
  for (const result of results.filter(r => !r.valid)) {
    const reason = result.blocked ? "host blocks automated checks" : (result.status || result.error || "unavailable");
    console.log(`::warning title=External link needs review::${result.kind}: ${result.title} — ${result.url} (${reason})`);
  }
  if (results.some(result => !result.valid && !result.blocked)) {
    console.error("One or more external text/audio links could not be reached.");
    process.exitCode = 1;
  }
})();
