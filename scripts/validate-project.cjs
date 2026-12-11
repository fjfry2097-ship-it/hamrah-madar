const fs = require("node:fs");
const path = require("node:path");

function read(file) {
  return fs.readFileSync(path.join(process.cwd(), file), "utf8");
}
function fail(message) {
  console.error("QUALITY CHECK FAILED:", message);
  process.exitCode = 1;
}
function unique(values) {
  return values.length === new Set(values).size;
}

const html = read("index.html");
const css = read("style.css");
const app = read("app.js");
const dua = read("dua.js");
const duaSourcesDoc = read("docs/dua-sources.md");
const library = read("library.js");
const language = read("language.js");
const sw = read("sw.js");
const manifest = JSON.parse(read("manifest.json"));
const deployWorkflow = read(".github/workflows/static.yml");

const htmlIds = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
if (!unique(htmlIds)) fail("Duplicate id attributes in index.html");
if (!html.includes('<nav class="main-nav" aria-label="ناوبری اصلی همراه مادر">')) fail("Main navigation is missing its accessible label");
if (!html.includes('id="languageToggle"') || !language.includes('window.setHamrahLanguage = setLanguage') ||
    !language.includes('button.dataset.languageToggleReady !== "true"') ||
    !language.includes('document.dispatchEvent(new CustomEvent("languagechange"')) {
  fail("The bilingual language switch must be present, initialized once, and notify app sections");
}
if (!language.includes('languageSafeGet("hamrah-madar-language") === "en" ? "en" : "fa"') ||
    !language.includes('document.documentElement.lang = language') ||
    !language.includes('document.documentElement.dir = language === "en" ? "ltr" : "rtl"')) {
  fail("The selected language must load consistently and update document language and direction");
}
if (!html.includes('name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"')) fail("Mobile viewport must support safe-area insets");
const mobileCss = read("style.css");
if (!mobileCss.includes("min-height: 44px") || !mobileCss.includes("font-size: 16px") ||
    !mobileCss.includes("env(safe-area-inset-top)") || !mobileCss.includes("env(safe-area-inset-bottom)")) {
  fail("Mobile touch targets, input sizing, or safe-area spacing are missing");
}
if (!/const CACHE = "hamrah-madar-v\d+";/.test(sw)) fail("Service worker cache version is missing or invalid");

const cacheVersion = sw.match(/const CACHE = "hamrah-madar-v(\d+)";/)?.[1] || "";
const duaAssetVersion = html.match(/src="dua\.js\?v=(\d+)"/)?.[1] || "";
if (!cacheVersion || !duaAssetVersion || cacheVersion !== duaAssetVersion ||
    !read("README.md").includes("نسخه منتشرشده: v" + duaAssetVersion)) {
  fail("The published dua.js version, service-worker cache version, and README release version must match");
}
for (const asset of ["app.js", "dua.js", "language.js"]) {
  const escapedAsset = asset.replace(".", "\\.");
  const match = html.match(new RegExp('src="' + escapedAsset + '(\\?v=\\d+)?"'));
  const reference = match?.[0]?.replace(/^src="/, "").replace(/"$/, "");
  if (!reference || !sw.includes('"./' + reference + '"')) {
    fail("Service worker asset reference is missing or stale for " + asset);
  }
}
if (!mobileCss.includes("--green: #79b83f") || !mobileCss.includes("--deep: #315b27") ||
    !mobileCss.includes("--pale: #e8f3df") || !mobileCss.includes(".hero")) {
  fail("The approved grassy-green palette must remain consistent across the app");
}
const pregnancyCalendarChecks = [
  [html.includes('id="pregnancyCalendarDays"'), "Daily calendar grid"],
  [html.includes('id="pregnancyPrevMonth"') && html.includes('id="pregnancyNextMonth"'), "Calendar month navigation"],
  [app.includes("function renderPregnancyCalendar()"), "Calendar rendering"],
  [app.includes("function renderEntries() {\n    renderPregnancyCalendar();"), "Calendar renders on diary initialization and refreshes with diary changes"],
  [app.includes("Math.min(40, Math.floor(gestationalDay / 7) + 1)"), "Calendar week is capped at 40 on the due date"],
  [app.includes('data-calendar-date'), "Selectable calendar dates"],
  [app.includes("calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1)"), "Previous month navigation"],
  [app.includes("memoryDates.has(value)"), "Diary memory markers on calendar"],
  [css.includes(".pregnancy-calendar-days") && css.includes(".pregnancy-calendar-day.is-today"), "Responsive calendar styling"]
];
pregnancyCalendarChecks.push(
  [app.includes('replace(/\\d/g'), "Persian calendar day numeral conversion"],
  [app.includes('addEventListener("languagechange", renderPregnancyCalendar)'), "Calendar refreshes after language changes"],
  [language.includes('"ماه قبل": "Previous month"') && language.includes('"روزهای بارداری": "Pregnancy days"'), "Bilingual calendar labels"]
);
for (const [passed, description] of pregnancyCalendarChecks) {
  if (!passed) fail("Pregnancy calendar check failed: " + description);
}

if (!library.includes("function isValidDiaryDate(value)") ||
    !library.includes("date.getUTCFullYear() === year") ||
    !library.includes("!isValidDiaryDate(due) || !isValidDiaryDate(item.date)")) {
  fail("Pregnancy diary month matching must reject impossible calendar dates");
}
const bottomNavIds = ["libraryHomeBtn", "libraryQuranBtn", "libraryDuaBtn", "libraryMonthsBtn", "libraryDiaryBtn"];
if (bottomNavIds.some(id => !library.includes('id="' + id + '"'))) {
  fail("The five-item bottom navigation is incomplete");
}
if (!library.includes('.bottom-nav {\n      display: none !important;') ||
    !library.includes('document.getElementById("libraryHomeBtn")\n    .addEventListener("click", showHome)') ||
    !library.includes('document.getElementById("libraryQuranBtn")\n    .addEventListener("click", () => openCategory("quran"))') ||
    !library.includes('document.getElementById("libraryDuaBtn")\n    .addEventListener("click", () => openCategory("duas"))') ||
    !library.includes('document.getElementById("libraryMonthsBtn")\n    .addEventListener("click", () => openCategory("months"))') ||
    !library.includes('document.getElementById("libraryDiaryBtn")\n    .addEventListener("click", () => {') ||
    !library.includes('addBackButton(quran, () => renderList(currentItems))') ||
    !library.includes('addBackButton(duas, () => renderList(currentItems))') ||
    !library.includes('surahSelect.dispatchEvent(\n          new Event("change", { bubbles: true })') ||
    !library.includes('duaSelect.dispatchEvent(\n          new Event("change", { bubbles: true })')) {
  fail("Library navigation must hide the duplicate legacy bar and preserve all five destinations, reader entry, and return paths");
}
if (!library.includes('aria-label="ماه‌های بارداری"') || !library.includes('aria-label="دفترچه مادرانه"')) {
  fail("The new bottom navigation actions must retain accessible labels");
}
if (!app.includes("Number.isFinite(dateDays(item.date))") ||
    !app.includes("Number.isFinite(dateDays(dateInput.value))") ||
    !app.includes("appSafeRemove(dueDateKey)")) {
  fail("Pregnancy calendar and diary must reject invalid saved and submitted dates");
}
if (!app.includes("const hasValidDueDate = Number.isFinite(dateDays(dueValue))") ||
    !app.includes("gestationalDays < 0 || gestationalDays > 280") ||
    !app.includes("Math.floor(gestationalDays / 7) + 1") ||
    !app.includes("gestationalDays % 7") ||
    !app.includes("Math.floor(gestationalDays / (280 / 9)) + 1") ||
    !app.includes("بیرون از بازه محاسبه تقریبی ۰ تا ۴۰ هفته") ||
    !app.includes("falls outside the estimated 0–40 week range")) {
  fail("Pregnancy progress must distinguish a missing due date from dates outside the estimated 0–40 week range and preserve week/day/month boundaries");
}
if (!app.includes("date.getUTCFullYear() !== year") ||
    !app.includes("date.getUTCMonth() !== month - 1") ||
    !app.includes("date.getUTCDate() !== day") ||
    !app.includes("entries = previous;") ||
    !app.includes("renderEntries();")) {
  fail("Mother diary must reject impossible dates and restore deleted entries when storage fails");
}

if (!app.includes('if (document.hidden)') || !app.includes('audio.pause();')) fail("Quran audio must pause when the app is backgrounded");
if (!/document\.addEventListener\("hamrah:sectionchange",[\s\S]*?audio\.pause\(\);[\s\S]*?\}\);/.test(app) ||
    !/document\.addEventListener\("click",[\s\S]*?dispatchEvent\(new CustomEvent\("hamrah:sectionchange"/.test(app)) {
  fail("Internal section navigation must stop Quran audio");
}
if (!/document\.addEventListener\("hamrah:sectionchange",[\s\S]*?duaAudio\.pause\(\);[\s\S]*?\}\);/.test(dua)) {
  fail("Internal section navigation must stop dua audio");
}
if (!dua.includes('document.addEventListener("visibilitychange"') || !dua.includes("duaAudio.pause();")) fail("Dua recitation must pause when the app is backgrounded");
if (!app.includes('window.addEventListener("pagehide"') || !dua.includes('window.addEventListener("pagehide"')) {
  fail("Quran and dua audio must stop when the page is left");
}
if (!library.includes('section.querySelectorAll(".library-generated-back")') ||
    !library.includes('button.className = "library-back library-generated-back"') ||
    !library.includes('id="clearHeartNote"')) {
  fail("Adding a navigation back button must not remove the clear-note action");
}
const activeTranslationPosition = dua.indexOf("const activeTranslation = activeLanguage");
const translationAvailabilityPosition = dua.indexOf("const translationUnavailable =");
if (activeTranslationPosition < 0 || translationAvailabilityPosition < activeTranslationPosition) {
  fail("The selected prayer translation must be initialized before its availability is checked");
}
if (!dua.includes("duaSyncDraft = [{ index: 0, time: 0 }];") ||
    !dua.includes("const expectedIndex = previousCue ? previousCue.index + 1 : 0")) {
  fail("The first prayer passage must remain anchored at audio time zero and later passages must be recorded sequentially");
}
if (!dua.includes('id="duaSyncStart"') ||
    !dua.includes('id="duaSyncSave"') ||
    !dua.includes('id="duaSyncReset"') ||
    !dua.includes("function activeTimedPassage(time)") ||
    !dua.includes("function clearDuaPassageActive()") ||
    !dua.includes("function recordDuaSyncCue(index)") ||
    !dua.includes("if (duaSyncRecording) {\n    duaSyncDraft = [{ index: 0, time: 0 }];") ||
    !dua.includes("cards[index].scrollIntoView") ||
    !dua.includes('card.setAttribute("aria-current", "location")') ||
    !dua.includes('duaAudio.addEventListener("timeupdate"') ||
    !dua.includes("hamrah-madar-dua-sync-v1-") ||
    !mobileCss.includes(".dua-sync-controls")) {
  fail("Dua audio-to-text timing controls, local persistence, or automatic passage highlighting are missing");
}
if (!app.includes('if (ayahs.length && activeQuranAudioUrl) playCurrentAyah();') ||
    !app.includes('Retry audio for this ayah') ||
    !app.includes('const bitrate = reciter === "ar.sudais" ? 192 : 128;') ||
    !app.includes('/quran/audio/${bitrate}/${reciter}/${ayah.number}.mp3') ||
    !app.includes('audio.addEventListener("error"')) {
  fail("Quran audio errors must expose a working retry action for the current ayah");
}
if (!dua.includes("function isCurrentDuaAudio()") ||
    !dua.includes("duaAudio.currentSrc === new URL(item.audio, document.baseURI).href") ||
    !dua.includes('error?.name === "AbortError"')) {
  fail("Dua audio events must ignore stale sources and aborted playback requests");
}
if (!html.includes('id="connectionStatus"') || !html.includes('addEventListener("offline", updateConnectionStatus)') ||
    !html.includes('addEventListener("online", updateConnectionStatus)') ||
    !html.includes("navigator.onLine")) {
  fail("Offline and online connection guidance is missing");
}
if (!html.includes("Loading Quran verses and streaming audio requires an internet connection.") ||
    !html.includes("دریافت آیات و پخش صوت به اینترنت نیاز دارد")) {
  fail("Offline guidance must explain which features require internet in both languages");
}
if (!language.includes("حالت آفلاین: بخش‌های ذخیره‌شده برنامه در دسترس‌اند؛ دریافت آیات و پخش صوت به اینترنت نیاز دارد.")) {
  fail("Offline status guidance is missing its English translation");
}
if (!mobileCss.includes(".connection-status") || !mobileCss.includes(".connection-status[hidden]")) {
  fail("Offline connection status styling is missing");
}
if (!html.includes('<a class="skip-link" href="#main-content">رفتن به محتوای اصلی</a>') || !html.includes('<main id="main-content">') || !read("style.css").includes(".skip-link:focus")) fail("Keyboard skip link or focus styling is missing");
if (!language.includes('"رفتن به محتوای اصلی": "Skip to main content"')) fail("Skip link English translation is missing");

const appIds = [...app.matchAll(/\$\(["']([^"']+)["']\)/g)].map(match => match[1]);
const missingAppIds = [...new Set(appIds.filter(id => !htmlIds.includes(id)))];
if (missingAppIds.length) fail("app.js references missing HTML IDs: " + missingAppIds.join(", "));

const scriptOrder = ["app.js", "dua.js", "library.js", "language.js"];
const scriptPositions = scriptOrder.map(file => {
  const exact = html.indexOf('src="' + file + '"');
  return exact >= 0 ? exact : html.indexOf('src="' + file + '?');
});
if (scriptPositions.some(position => position < 0) || !scriptPositions.every((position, i) => i === 0 || position > scriptPositions[i - 1])) {
  fail("Core scripts are missing or loaded in the wrong order");
}

if (!deployWorkflow.includes("path: '_site'") || deployWorkflow.includes("path: '.'")) {
  fail("Pages workflow must publish only the staged public site directory");
}
const qualityWorkflow = read(".github/workflows/quality.yml");
if (!qualityWorkflow.includes("node scripts/check-external-media.cjs") ||
    !qualityWorkflow.includes("continue-on-error: true")) {
  fail("External media reachability check must run as a non-blocking quality report");
}

if (!html.includes('id="chelehStatus"') || !app.includes("const storageAvailable =") ||
    !app.includes('appSafeSet(prefix + "-dates"') ||
    !app.includes("Array.isArray(dates)") ||
    !app.includes("Math.min(40, recordedDates.length)")) {

  fail("The 40-day tracker must report and safely handle storage failures");
}
if (!html.includes('id="retrySurah"') || !app.includes("retrySurah.addEventListener")) {
  fail("Quran retry control is not connected");
}
if (!html.includes("برای نصب: در اندروید") || !html.includes("Add to Home Screen")) fail("Mobile installation instructions are missing");
if (!language.includes("On iPhone, open Safari") || !language.includes("on Android, open the Chrome menu")) fail("Installation instructions must be translated into English");
if (!mobileCss.includes(".install-hint")) fail("Installation guidance styling is missing");
if (!html.includes("beforeinstallprompt") || !html.includes('installButton.id = "installApp"')) {
  fail("Native PWA installation prompt is missing");
}
if (!app.includes('arabicText.lang = "ar"')) fail("Quran verses are missing Arabic language metadata");
if (!mobileCss.includes(".ayah {") ||
    !mobileCss.includes("border: 1px solid #dce8d8;") ||
    !mobileCss.includes("background: #ffffff;") ||
    !mobileCss.includes(".ayah.active {") ||
    !mobileCss.includes("border-color: #79b83f;")) {
  fail("Quran verses must render as separate soft rectangular cards with a green active state");
}

if (!app.includes("quran-uthmani,fa.makarem,en.sahih") ||
    !app.includes("persianEdition.ayahs[index].text") ||
    !app.includes("englishEdition.ayahs[index].text") ||
    !app.includes('persianTranslation.lang = "fa"') ||
    !app.includes('englishTranslation.lang = "en"') ||
    !mobileCss.includes(".english-ui .ayah-translation-fa { display: none; }") ||
    !mobileCss.includes("body:not(.english-ui) .ayah-translation-en { display: none; }")) {
  fail("Every Quran ayah must display a correctly sourced Persian or English translation matching the selected app language");
}
if (!app.includes("Translations: Persian — Naser Makarem Shirazi; English — Saheeh International") ||
    !app.includes("ترجمه فارسی: ناصر مکارم شیرازی")) {
  fail("Quran translation credits must identify the translators");
}

if (!language.includes("translateElement(document.head)")) fail("Document title and metadata are not translated");
if (!language.includes("formatLocalizedNumbers()") || !app.includes("dataset.numberValue") || !library.includes("dataset.numberValue")) {
  fail("Dynamic Quran, library, and 40-day numbers must follow the selected language locale");
}
if (!app.includes("window.translateAppText(\"پیشرفت این چله از ابتدا شروع شود؟\")") ||
    !language.includes("\"پیشرفت این چله از ابتدا شروع شود؟\"")) fail("The 40-day reset confirmation is not bilingual");
if (!library.includes("function filterItems(query)") || !language.includes("window.translateAppText")) {
  fail("Bilingual library search is not connected");
}
for (const label of ["نصب همراه مادر", "تلاش دوباره برای دریافت سوره", "ناوبری اصلی همراه مادر"]) {
  if (!language.includes(JSON.stringify(label))) fail("Missing translation for: " + label);
}
if (!language.includes('"یک سوره را انتخاب کنید": "Select a surah"')) fail("Dynamic surah selection prompt is missing its English translation");
for (const [fa, en] of [["توقف قرائت", "Pause recitation"], ["ادامه قرائت", "Resume recitation"], ["پخش قرآن", "Play Quran"], ["توقف قرائت قرآن", "Pause Quran recitation"], ["ادامه قرائت قرآن", "Resume Quran recitation"], ["پخش قرائت قرآن", "Play Quran recitation"]]) {
  if (!language.includes(JSON.stringify(fa) + ": " + JSON.stringify(en))) fail("Missing English translation for Quran playback control: " + fa);
}

const surahStart = library.indexOf("const surahs = [");
const surahEnd = library.indexOf("];", surahStart);
const surahBlock = surahStart >= 0 && surahEnd >= 0 ? library.slice(surahStart, surahEnd) : "";
const surahIds = [...surahBlock.matchAll(/\["(\d+)",\s*"[^"]+"\]/g)].map(match => Number(match[1]));
if (surahIds.length !== 114 || !surahIds.every((id, index) => id === index + 1)) {
  fail("The Quran catalog must contain exactly 114 sequential surahs");
}

const monthGuideStart = library.indexOf("const pregnancyMonthGuide = [");
const monthGuideEnd = library.indexOf("];", monthGuideStart);
const monthGuideBlock = monthGuideStart >= 0 && monthGuideEnd >= 0
  ? library.slice(monthGuideStart, monthGuideEnd)
  : "";
const monthGuideCount = [...monthGuideBlock.matchAll(/^\s*\["ماه /gm)].length;
if (monthGuideCount !== 9) fail("Pregnancy guidance must contain all nine months");

const expectedMonthRanges = [
  "هفته‌های ۱ تا ۴", "هفته‌های ۵ تا ۸", "هفته‌های ۹ تا ۱۳",
  "هفته‌های ۱۴ تا ۱۷", "هفته‌های ۱۸ تا ۲۲", "هفته‌های ۲۳ تا ۲۷",
  "هفته‌های ۲۸ تا ۳۱", "هفته‌های ۳۲ تا ۳۵", "هفته‌های ۳۶ تا ۴۰"
];
for (const range of expectedMonthRanges) {
  if (!monthGuideBlock.includes(JSON.stringify(range))) {
    fail("Pregnancy month guide is missing or has changed an expected week range: " + range);
  }
}
const monthEntriesStart = library.indexOf("const monthEntries = [");
const monthEntriesEnd = library.indexOf("];", monthEntriesStart);
const monthEntriesBlock = monthEntriesStart >= 0 && monthEntriesEnd >= 0
  ? library.slice(monthEntriesStart, monthEntriesEnd)
  : "";
const monthCareStart = library.indexOf("const pregnancyMonthCare = [");
const monthCareEnd = library.indexOf("];", monthCareStart);
const monthCareBlock = monthCareStart >= 0 && monthCareEnd >= 0
  ? library.slice(monthCareStart, monthCareEnd)
  : "";
for (const [label, block] of [
  ["growth guide", monthGuideBlock],
  ["mother diary prompts", monthEntriesBlock],
  ["care reminders", monthCareBlock]
]) {
  const phrases = [...block.matchAll(/"((?:[^"\\]|\\.)*)"/g)]
    .map(match => { try { return JSON.parse('"' + match[1] + '"'); } catch { return match[1]; } })
    .filter(value => /[\\u0600-\\u06FF]/.test(value));
  for (const phrase of phrases) {
    if (!language.includes(JSON.stringify(phrase) + ":")) {
      fail("Pregnancy " + label + " is missing an English translation: " + phrase);
    }
  }
}
if (!library.includes("https://www.nhsinform.scot/ready-steady-baby/pregnancy/your-baby-s-development/how-your-baby-develops-week-to-week/")) {
  fail("Pregnancy growth guide must retain its NHS Inform source link");
}
if (!monthCareBlock.includes("حرکت جنین را تا زمان زایمان بشناس") ||
    !monthCareBlock.includes("بی‌درنگ با واحد مامایی یا زایشگاه تماس بگیر")) {
  fail("Pregnancy care reminders must preserve the urgent reduced-fetal-movement advice");
}


const birthPrepStart = library.indexOf("const birthPrepItems = [");
const birthPrepEnd = library.indexOf("];", birthPrepStart);
const birthPrepBlock = birthPrepStart >= 0 && birthPrepEnd >= 0
  ? library.slice(birthPrepStart, birthPrepEnd)
  : "";
const birthPrepCount = [...birthPrepBlock.matchAll(/^\s*\["/gm)].length;
if (birthPrepCount !== 8) fail("Birth preparation checklist must contain exactly eight steps");
const birthPrepRequiredTranslations = [
  "آمادگی برای زایمان",
  "قرار نیست همه‌چیز بی‌نقص باشد؛ قدم‌های کوچک و هماهنگی با تیم مراقبت کافی است.",
  "چک‌لیست روزهای پیش رو",
  "هر مورد را هر زمان آماده شد علامت بزن. وضعیت روی همین دستگاه ذخیره می‌شود.",
  "خواسته‌ها و ترجیحات من",
  "می‌توانی خواسته‌هایت درباره همراه، آرامش، ارتباط و مراقبت پس از تولد را برای گفت‌وگو با تیم درمان بنویسی.",
  "یادداشت شخصی من",
  "دوست دارم تیم مراقبت چه چیزهایی درباره من بداند؟",
  "یادآوری مهم",
  "این چک‌لیست جایگزین راهنمایی پزشکی نیست. اگر حرکت جنین کمتر یا متفاوت از الگوی معمول شد، خونریزی، خروج مایع یا نشانه نگران‌کننده دیگری داشتی، منتظر تکمیل چک‌لیست نمان و فوراً با زایشگاه یا خدمات فوریت‌های پزشکی محل زندگی‌ات تماس بگیر.",
  "وضعیت چک‌لیست در همین دستگاه ذخیره شد.",
  "ذخیره‌سازی در دسترس نیست؛ وضعیت چک‌لیست را پیش از بستن صفحه یادداشت کن."
];
const birthPrepLabels = [...birthPrepBlock.matchAll(/^\s*\["([^"]+)"\]/gm)].map(match => match[1]);
birthPrepRequiredTranslations.push(...birthPrepLabels);
for (const phrase of birthPrepRequiredTranslations) {
  if (!language.includes(JSON.stringify(phrase) + ":")) {
    fail("Birth preparation is missing an English translation for: " + phrase);
  }
}
if (!library.includes('"hamrah-madar-birth-prep"') ||
    !library.includes('JSON.parse(raw)') ||
    !library.includes('saved.checked[index] = checkbox.checked') ||
    !library.includes('librarySafeSet(key, JSON.stringify(saved))') ||
    !library.includes('note.addEventListener("input"') ||
    !library.includes('document.addEventListener("languagechange", updateProgress)')) {
  fail("Birth preparation progress and notes must persist and refresh their progress label when language changes");
}


const duaStart = dua.indexOf("const duaItems = {");
const duaEnd = dua.indexOf("\n};", duaStart);
const duaBlock = duaStart >= 0 && duaEnd >= 0 ? dua.slice(duaStart, duaEnd) : "";
const duaIds = [...duaBlock.matchAll(/^  ([a-zA-Z0-9_]+): \{/gm)].map(match => match[1]);
const optionIds = [...dua.matchAll(/<option value="([^"]+)"/g)].map(match => match[1]);
if (!duaIds.length || !unique(duaIds)) fail("Prayer data keys are missing or duplicated");
if (duaIds.length !== 15) fail("The approved prayer and ziyarat library must contain fifteen entries");
if (/جوشن|Jawshan|Joshan/i.test(duaBlock)) fail("Jawshan Kabir must not be included in the prayer library");
if (!unique(optionIds)) fail("Prayer selector contains duplicate options");
const unmatchedOptions = optionIds.filter(id => !duaIds.includes(id));
const unmatchedData = duaIds.filter(id => !optionIds.includes(id));
if (unmatchedOptions.length || unmatchedData.length) {
  fail("Prayer data and selector do not match; missing data: " + unmatchedOptions.join(", ") + "; missing options: " + unmatchedData.join(", "));
}
for (const id of duaIds) {
  const match = duaBlock.match(new RegExp("  " + id + ": \\{([\\s\\S]*?)\\n  \\},?"));
  const body = match?.[1] || "";
  for (const field of ["title", "audio", "arabic", "translation", "source"]) {
    if (!new RegExp("\\b" + field + ":").test(body)) fail("Prayer " + id + " is missing field " + field);
  }
  const title = body.match(/title:\s*"([^"]+)"/)?.[1] || "";
  const source = body.match(/source:\s*"([^"]+)"/)?.[1] || "";
  const audio = body.match(/audio:\s*"([^"]*)"/)?.[1] || "";
  if (!/^https:\/\//.test(source)) fail("Prayer " + id + " has an invalid source URL");
  if (audio && !/^https:\/\//.test(audio)) fail("Prayer " + id + " has an invalid audio URL");
  if (!duaSourcesDoc.includes("| " + title + " | " + source + " | " + audio + " |")) {
    fail("Prayer source/audio inventory is missing or out of sync for: " + id);
  }
}

// Known excerpts must never be advertised as complete until their full source text and translation are added.
const knownIncompletePrayers = [];
for (const id of knownIncompletePrayers) {
  const match = duaBlock.match(new RegExp("^  " + id + ": \\{([\\s\\S]*?)^  \\},?", "m"));
  if (!match) {
    fail("Known prayer entry is missing: " + id);
    continue;
  }
  if (/\bcomplete:\s*true/.test(match[1])) {
    fail("Incomplete prayer must not be marked complete: " + id);
  }
}

const ashuraEntry = duaBlock.match(/^  ashura: \{([\s\S]*?)^  \},?/m)?.[1] || "";
function countPrayerArrayItems(body, key) {
  const match = body.match(new RegExp("^    " + key + ": \\[([\\s\\S]*?)^    \\],", "m"));
  return match ? [...match[1].matchAll(/^\s{6}"/gm)].length : -1;
}
if (countPrayerArrayItems(ashuraEntry, "arabic") !== countPrayerArrayItems(ashuraEntry, "translation") ||
    countPrayerArrayItems(ashuraEntry, "arabic") !== countPrayerArrayItems(ashuraEntry, "translationEn")) {
  fail("Ziyarat Ashura Arabic, Persian, and English passage counts must remain aligned");
}

const kumaylEntry = duaBlock.match(/^  kumayl: {([\\s\\S]*?)^  },?/m)?.[1] || "";
if (countPrayerArrayItems(kumaylEntry, "arabic") !== countPrayerArrayItems(kumaylEntry, "translation") ||
    countPrayerArrayItems(kumaylEntry, "arabic") !== countPrayerArrayItems(kumaylEntry, "translationEn")) {
  fail("Dua Kumayl Arabic, Persian, and English passage counts must remain aligned");
}

const jamiakabiraStart = duaBlock.indexOf("  jamiakabira: {");
const jamiakabiraEnd = jamiakabiraStart >= 0 ? duaBlock.indexOf("\n  },", jamiakabiraStart) : -1;
const jamiakabiraEntry = jamiakabiraStart >= 0 && jamiakabiraEnd >= 0
  ? duaBlock.slice(jamiakabiraStart, jamiakabiraEnd)
  : "";
if (!jamiakabiraEntry.includes("complete: true") ||
    countPrayerArrayItems(jamiakabiraEntry, "arabic") !== 21 ||
    countPrayerArrayItems(jamiakabiraEntry, "translation") !== 21 ||
    countPrayerArrayItems(jamiakabiraEntry, "translationEn") !== 21) {
  fail("Jami'a Kabira must retain its complete, aligned set of 21 Arabic, Persian, and English passages");
}

const completePrayerEntries = [...duaBlock.matchAll(/^  ([a-zA-Z0-9_]+): \{([\s\S]*?)^  \},?/gm)];
for (const [, id, body] of completePrayerEntries) {
  if (!/^\s{4}complete:\s*true/m.test(body)) continue;
  const readPrayerField = field => {
    const arrayMatch = body.match(new RegExp(field + ':\\s*\\[([\\s\\S]*?)\\](?:\\.join\\("\\\\n\\\\n"\\))?'));
    if (arrayMatch) {
      try {
        return [...arrayMatch[1].matchAll(/"(?:\\.|[^"\\])*"/g)]
          .map(match => JSON.parse(match[0])).join("\n\n");
      } catch (_) { return ""; }
    }
    const fieldMatch = body.match(new RegExp(field + ':\\s*("(?:\\\\.|[^"\\\\])*")'));
    if (!fieldMatch) return "";
    try { return JSON.parse(fieldMatch[1]); } catch (_) { return ""; }
  };
  const arabicText = readPrayerField("arabic");
  const persianText = readPrayerField("translation");
  const englishText = readPrayerField("translationEn");
  const passageCount = value => value.split(/\n\s*\n|\n/).map(part => part.trim()).filter(Boolean).length;
  if (arabicText.length < 200 || persianText.length < 150 || englishText.length < 150) {
    fail("Prayer marked complete has suspiciously short Arabic/Persian/English text: " + id);
  }
  const arabicPassages = passageCount(arabicText);
  const persianPassages = passageCount(persianText);
  // Arabic and Persian are the paired reader columns. English sources may
  // segment the same continuous translation differently, so validate its
  // presence and length above without requiring identical paragraph counts.
  if (arabicPassages !== persianPassages) {
    fail("Prayer marked complete has misaligned Arabic and Persian passage counts: " + id);
  }
}
if (!dua.includes('item.complete ? "متن ثبت‌شده در کتابخانه" : "گزیده آغازین؛ ادامه متن هنوز در کتابخانه ثبت نشده است"') ||
    !dua.includes('item.complete ? "متن کامل دعا" : "گزیده آغازین دعا یا زیارت؛ نه متن کامل"')) {
  fail("The prayer reader and copied text must clearly distinguish complete texts from excerpts");
}
if (!dua.includes('card.classList.add("dua-passage-highlight")')) {
  fail("Every prayer passage must receive the shared visual emphasis style");
}
if (!dua.includes("const paired = arabicParts.length === translationParts.length") ||
    !dua.includes("translationParts.forEach(part =>") ||
    !dua.includes("card.appendChild(translated)")) {
  fail("Prayer reader must preserve every translation paragraph and place aligned translations under Arabic passages when counts match");
}

if (!dua.includes('const translationUnavailable = !String(activeTranslation || "").trim();') ||
    !dua.includes("An English translation is not yet available for this passage.") ||
    !dua.includes("ترجمه فارسی این دعا در این نسخه در دسترس نیست")) {
  fail("Prayer reader must clearly disclose a missing translation in both Persian and English instead of silently showing Arabic only");
}
if (!dua.includes('card.classList.toggle("dua-passage-selected", active)') ||
    !dua.includes('card.addEventListener("click", () => selectPassage(true))') ||
    !dua.includes('card.addEventListener("keydown"') ||
    !dua.includes('card.setAttribute("aria-current", "location")') ||
    !dua.includes('aria-pressed')) {
  fail("Prayer passages must support accessible manual and synchronized highlighting by touch and keyboard");
}

if (!dua.includes('afterText: "پس از پایان دعا، حاجت خود را از خداوند درخواست کن."') ||
    !dua.includes('afterTextEn: "After completing the supplication, ask God for what you need."') ||
    !dua.includes("renderDuaPassages(item.arabic, activeTranslation, activeLanguage, afterText, translationUnavailable")) {
  fail("Tawassul closing instruction must remain separate so all 14 Arabic passages align with their translations");
}

if (dua.includes('duaAudio.addEventListener("timeupdate"') &&
    (!dua.includes("function activeTimedPassage(time)") ||
     !dua.includes("next.index === cue.index + 1") ||
     !dua.includes('saved.audio !== item.audio'))) {
  fail("Automatic prayer highlighting must use saved per-audio timestamps and never guess across missing passages");
}
if (!dua.includes("duaAudio.paused || duaAudio.ended || duaAudio.readyState < 2") ||
    !dua.includes("const expectedIndex = previousCue ? previousCue.index + 1 : 0") ||
    !dua.includes("cue.index === index") ||
    !dua.includes("cue.time > cues[index - 1].time")) {
  fail("Prayer timing must be recorded only during playback, in passage order, with strictly increasing timestamps");
}

const duaFontControlChecks = [
  [dua.includes('id="duaFontDecrease"') && dua.includes('id="duaFontIncrease"') && dua.includes('id="duaFontReset"'), "Prayer reader font-size controls"],
  [dua.includes('const duaFontStorageKey = "hamrah-madar-dua-font-size"'), "Prayer reader font-size persistence"],
  [dua.includes('Math.max(22, duaFontSize - 2)') && dua.includes('Math.min(34, duaFontSize + 2)'), "Prayer reader font-size bounds"],
  [css.includes("--dua-arabic-size") && css.includes("--dua-translation-size"), "Prayer reader font-size styling"]
];
for (const [passed, description] of duaFontControlChecks) {
  if (!passed) fail("Prayer reader font-size check failed: " + description);
}

const duaUiTranslations = [
  "اندازه نوشته",
  "کوچک‌تر کردن نوشته",
  "بزرگ‌تر کردن نوشته",
  "اندازه پیش‌فرض",
  "دعایی را که دلت می‌خواهد همراهت باشد انتخاب کن",
  "گزیده آغازین دعا یا زیارت",
  "همراهی صوتی دعا",
  "پخش صوت دعا یا زیارت",
  "کپی متن عربی و ترجمه",
  "مطالعه متن کامل دعا یا زیارت",
  "هر وقت دلت خواست، می‌توانی به قرائت گوش بسپاری.",
  "با تغییر بخش، قرائت دعا متوقف شد.",
  "برای شنیدن قرائت، دکمه پخش را بزن.",
  "متن عربی و ترجمه کپی شد.",
  "کپی خودکار در این مرورگر در دسترس نیست؛ می‌توانی متن را انتخاب کنی.",
  "دوباره در حال دریافت فایل صوتی...",
  "پخش خودکار انجام نشد؛ پس از آماده‌شدن فایل، دکمه پخش را بزن.",
  "دریافت این فایل صوتی موفق نبود؛ می‌توانی دوباره تلاش کنی یا متن دعا را از پیوند منبع بخوانی.",
  "در حال آماده‌سازی پیوند صوتی...",
  "قرائت آماده است؛ هر زمان خواستی پخش کن.",
  "در حال پخش قرائت دلنشین دعا...",
  "در حال دریافت فایل صوتی...",
  "هر زمان خواستی، می‌توانی دوباره ادامه بدهی.",
  "امیدواریم این لحظه، آرامش‌بخش دلت بوده باشد.",
  "با خروج از برنامه، قرائت متوقف شد؛ هر زمان خواستی می‌توانی دوباره پخش کنی."
];
for (const phrase of duaUiTranslations) {
  if (!language.includes(JSON.stringify(phrase) + ":")) {
    fail("Prayer and ziyarat interface is missing an English translation: " + phrase);
  }
}

const translationKeys = [...language.matchAll(/^\s*"([^"]+)"\s*:/gm)].map(match => match[1]);
if (!unique(translationKeys)) fail("The translation dictionary contains duplicate keys");
const englishTranslations = [...language.matchAll(/^\s*"[^"]+"\s*:\s*"([^"]*)",?$/gm)].map(match => match[1]);
// Duplicate English values are allowed when Arabic source text and its Persian rendering share one English translation.
if (!app.includes('window.translateAppText?.(ariaLabelFa, "en")') ||
    !app.includes('playButton.setAttribute("aria-label", ariaLabel)')) {
  fail("Quran playback screen-reader labels must follow the selected language");
}
const prayerTitles = [...duaBlock.matchAll(/title:\s*"([^"]+)"/g)].map(match => match[1]);
const missingPrayerTitleTranslations = prayerTitles.filter(title => !translationKeys.includes(title));
if (missingPrayerTitleTranslations.length) {
  fail("Prayer titles are missing English translations: " + missingPrayerTitleTranslations.join(" | "));
}
const prayerTranslationEntries = [...duaBlock.matchAll(/^  ([a-zA-Z0-9_]+): \{([\s\S]*?)^  \},?/gm)];
const missingPrayerTranslations = prayerTranslationEntries
  .filter(([, , body]) => {
    const translation = body.match(/translation:\s*"([^"]*)"/)?.[1] || "";
    const translationEn = body.match(/translationEn:\s*"([^"]*)"/)?.[1] || "";
    return /[\u0600-\u06FF]/.test(translation) && !translationEn && !translationKeys.includes(translation);
  })
  .map(([, id]) => id);
if (missingPrayerTranslations.length) {
  fail("Prayer entries are missing an English translation or translationEn field: " + missingPrayerTranslations.join(", "));
}
const catalogStart = library.indexOf("const duaCatalog = {");
const catalogEnd = library.indexOf("const categoryTitles", catalogStart);
const catalogBlock = catalogStart >= 0 && catalogEnd >= 0 ? library.slice(catalogStart, catalogEnd) : "";
const catalogIds = [...catalogBlock.matchAll(/id:\s*"([a-zA-Z0-9_]+)"/g)].map(match => match[1]);
const duaCategory = catalogBlock.match(/duas:\s*\[([\s\S]*?)\]/)?.[1] || "";
const ziyaratCategory = catalogBlock.match(/ziyarat:\s*\[([\s\S]*?)\]/)?.[1] || "";
const duaCategoryIds = [...duaCategory.matchAll(/id:\s*"([a-zA-Z0-9_]+)"/g)].map(match => match[1]);
const ziyaratCategoryIds = [...ziyaratCategory.matchAll(/id:\s*"([a-zA-Z0-9_]+)"/g)].map(match => match[1]);
const missingCatalogData = catalogIds.filter(id => !duaIds.includes(id));
if (!unique(catalogIds)) fail("Prayer/ziyarat catalog contains duplicate entries");
if (catalogIds.length !== 15 || duaCategoryIds.length !== 10 || ziyaratCategoryIds.length !== 5) {
  fail("Prayer/ziyarat catalog must contain 10 duas and 5 ziyarat entries");
}
if (!catalogIds.length || missingCatalogData.length) {
  fail("Prayer/ziyarat catalog entries are missing matching data: " + missingCatalogData.join(", "));
}

const bottomNavStart = html.indexOf('<nav class="bottom-nav"');
const bottomNavEnd = html.indexOf("</nav>", bottomNavStart);
const bottomNav = bottomNavStart >= 0 && bottomNavEnd >= 0
  ? html.slice(bottomNavStart, bottomNavEnd + 6)
  : "";
const bottomNavTargets = [...bottomNav.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
if (bottomNavTargets.join(",") !== "top,quran,duas,months,motherDiary") {
  fail("Bottom navigation must link to home, Quran, prayers, months, and diary in the approved order");
}
for (const target of bottomNavTargets) {
  if (!new RegExp('id="' + target + '"').test(html)) fail("Bottom navigation target is missing: " + target);
}
for (const label of ["خانه", "دعاها", "ماه‌ها", "دفترچه"]) {
  if (!language.includes('"' + label + '"')) fail("Bottom navigation label is missing an English translation: " + label);
}

const diaryDraftKey = "hamrah-madar-mother-diary-draft";
const diaryAutosaveChecks = [
  [app.includes(diaryDraftKey), "Diary draft storage key"],
  [/function saveDiaryDraft\s*\(/.test(app), "Diary draft autosave function"],
  [/function clearDiaryDraft\s*\(/.test(app), "Diary draft clear function"],
  [/appSafeSet\(diaryDraftKey, JSON\.stringify\(draft\)\)/.test(app), "Diary draft persistence"],
  [/JSON\.parse\(appSafeGet\(diaryDraftKey\)/.test(app), "Diary draft restoration"],
  [/addEventListener\("input", saveDiaryDraft\)/.test(app), "Diary input autosave"],
  [/addEventListener\("change", saveDiaryDraft\)/.test(app), "Diary change autosave"],
  [/appSafeRemove\(diaryDraftKey\)/.test(app), "Diary draft cleanup"]
];
for (const [passed, description] of diaryAutosaveChecks) {
  if (!passed) fail("Mother diary autosave check failed: " + description);
}

for (const size of [192, 512]) {
  const icon = (manifest.icons || []).find(item => item.sizes === size + "x" + size);
  if (!icon) {
    fail("PWA manifest is missing a " + size + "x" + size + " icon");
    continue;
  }
  const iconPath = path.join(process.cwd(), icon.src);
  if (!fs.existsSync(iconPath)) {
    fail("PWA icon file does not exist: " + icon.src);
    continue;
  }
  if (icon.type === "image/png") {
    const png = fs.readFileSync(iconPath);
    if (png.length < 24 || png.toString("hex", 0, 8) !== "89504e470d0a1a0a" ||
        png.readUInt32BE(16) !== size || png.readUInt32BE(20) !== size) {
      fail("PWA PNG icon has incorrect dimensions: " + icon.src);
    }
  } else if (icon.type === "image/svg+xml") {
    const svg = fs.readFileSync(iconPath, "utf8");
    if (!svg.includes("viewBox=") || !svg.includes("512 512")) {
      fail("PWA SVG icon must provide a 512x512 viewBox: " + icon.src);
    }
  }
}

const assetsBlock = sw.match(/const ASSETS = \[([\s\S]*?)\];/)?.[1] || "";
const assets = [...assetsBlock.matchAll(/"\.\/([^"]+)"/g)].map(match => match[1]).filter(file => file !== "");
for (const asset of assets) {
  if (!fs.existsSync(path.join(process.cwd(), asset.split("?")[0]))) fail("Service worker asset does not exist: " + asset);
}

if (!process.exitCode) {
  console.log("Project consistency checks passed:");
  console.log("- HTML IDs and app.js selectors");
  console.log("- Core script loading order");
  console.log("- All 114 Quran surahs");
  console.log("- All 15 prayer/ziyarat catalog entries and source/audio URL formats");
  console.log("- Mother diary autosave, restoration, and cleanup");
  console.log("- Unique translation keys");
  console.log("- Service worker asset files");
}
