
const key = "hamrah-madar-cheleh-days";
let days = Number(localStorage.getItem(key) || 0);

const count = document.getElementById("count");
const bar = document.getElementById("progressBar");

function render() {
  if (count) {
    count.textContent = new Intl.NumberFormat("fa-IR").format(days);
  }
  if (bar) {
    bar.style.width = Math.min(days / 40 * 100, 100) + "%";
  }
}

const markDay = document.getElementById("markDay");
if (markDay) {
  markDay.addEventListener("click", () => {
    if (days < 40) {
      days++;
      localStorage.setItem(key, days);
      render();
    }
  });
}

const resetDays = document.getElementById("resetDays");
if (resetDays) {
  resetDays.addEventListener("click", () => {
    if (confirm("شمارش این چله از ابتدا آغاز شود؟")) {
      days = 0;
      localStorage.setItem(key, days);
      render();
    }
  });
}

document.querySelectorAll("[data-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

render();

// بخش قرآن و قرائت هماهنگ با آیات
const surahSelect = document.getElementById("surahSelect");
const reciterSelect = document.getElementById("reciterSelect");
const audio = document.getElementById("quranAudio");
const surahText = document.getElementById("surahText");
const status = document.getElementById("quranStatus");
const playButton = document.getElementById("playQuran");
const nextButton = document.getElementById("nextAyah");
const previousButton = document.getElementById("previousAyah");

let ayahs = [];
let currentIndex = 0;
let loading = false;

// نام فارسی قاریان
const reciterNames = {
  "ar.alafasy": "مشاری بن راشد العفاسی",
  "ar.abdurrahmaansudais": "عبدالرحمن السدیس",
  "ar.husary": "محمود خلیل الحصری",
  "ar.minshawi": "محمد صدیق المنشاوی",
  "ar.mahermuaiqly": "ماهر المعیقلی"
};

function showStatus(message) {
  if (status) status.textContent = message;
}

function highlightAyah() {
  if (!surahText) return;

  const verses = surahText.querySelectorAll(".ayah");

  verses.forEach((verse, index) => {
    verse.classList.toggle("active", index === currentIndex);
  });

  const active = verses[currentIndex];

  if (active) {
    active.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function showVerses() {
  if (!surahText) return;

  surahText.replaceChildren();

  ayahs.forEach((ayah, index) => {
    const verse = document.createElement("div");
    verse.className = "ayah";
    verse.dataset.index = index;

    const text = document.createElement("span");
    text.className = "ayah-text";
    text.textContent = ayah.text;

    const number = document.createElement("small");
    number.className = "ayah-number";
    number.textContent =
      " ﴿" +
      new Intl.NumberFormat("fa-IR").format(ayah.numberInSurah) +
      "﴾ ";

    verse.append(text, number);
    surahText.appendChild(verse);
  });

  highlightAyah();
}

async function loadSurah() {
  if (!surahSelect || !surahText) return;

  const surahNumber = surahSelect.value;
  if (!surahNumber) return;

  loading = true;

  if (audio) {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }

  ayahs = [];
  currentIndex = 0;
  surahText.replaceChildren();

  showStatus("در حال دریافت آیات سوره...");

  try {
    const response = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahNumber}`
    );

    if (!response.ok) throw new Error("خطا در دریافت متن");

    const result = await response.json();

    if (result.code !== 200 || !result.data?.ayahs) {
      throw new Error("متن سوره دریافت نشد");
    }

    ayahs = result.data.ayahs;
    showVerses();

    showStatus(
      "متن سوره آماده است. برای شروع قرائت، دکمه پخش را بزنید."
    );
  } catch (error) {
    showStatus(
      "دریافت متن قرآن ناموفق بود. اتصال اینترنت را بررسی کنید."
    );
  } finally {
    loading = false;
  }
}

async function loadReciters() {
  if (!reciterSelect) return;

  showStatus("در حال دریافت فهرست قاریان...");

  try {
    const response = await fetch(
      "https://api.alquran.cloud/v1/edition/format/audio?language=ar&type=versebyverse"
    );

    if (!response.ok) throw new Error("Reciters unavailable");

    const result = await response.json();

    const reciters = (result.data || []).filter(
      (item) =>
        item.language === "ar" &&
        item.format === "audio" &&
        item.type === "versebyverse"
    );

    const preferred = [
      "ar.alafasy",
      "ar.abdurrahmaansudais",
      "ar.husary",
      "ar.minshawi",
      "ar.mahermuaiqly"
    ];

    reciters.sort((a, b) => {
      const ai = preferred.indexOf(a.identifier);
      const bi = preferred.indexOf(b.identifier);

      return (ai === -1 ? 999 : ai) -
             (bi === -1 ? 999 : bi);
    });

    reciterSelect.replaceChildren();

    reciters.forEach((reciter) => {
      const option = document.createElement("option");

      option.value = reciter.identifier;

      option.textContent =
        reciterNames[reciter.identifier] ||
        reciter.name ||
        "قاری قرآن";

      reciterSelect.appendChild(option);
    });

    if (reciters.length === 0) {
      throw new Error("No Arabic reciters");
    }

    if (reciters.some((r) => r.identifier === "ar.alafasy")) {
      reciterSelect.value = "ar.alafasy";
    }

    showStatus("قاری را انتخاب کنید و سپس دکمه پخش را بزنید.");

  } catch (error) {
    reciterSelect.replaceChildren();

    const option = document.createElement("option");
    option.value = "ar.alafasy";
    option.textContent = "مشاری بن راشد العفاسی";

    reciterSelect.appendChild(option);

    showStatus(
      "فهرست قاریان بارگذاری نشد؛ قاری پیش‌فرض انتخاب شده است."
    );
  }
}

function playCurrentAyah() {
  if (!ayahs.length || !reciterSelect || !audio) return;

  const ayah = ayahs[currentIndex];
  const reciter = reciterSelect.value || "ar.alafasy";

  if (!ayah) return;

  highlightAyah();

  const audioUrl =
    `https://cdn.islamic.network/quran/audio/128/${reciter}/${ayah.number}.mp3`;

  audio.src = audioUrl;
  audio.load();

  showStatus(
    "در حال پخش آیه " +
    new Intl.NumberFormat("fa-IR").format(ayah.numberInSurah)
  );

  audio.play().catch(() => {
    showStatus("پخش صوت انجام نشد. دوباره دکمه پخش را بزنید.");
  });
}

if (surahSelect) {
  surahSelect.addEventListener("change", loadSurah);
}

if (playButton) {
  playButton.addEventListener("click", () => {
    if (loading) return;

    if (!ayahs.length) {
      loadSurah();
      return;
    }

    if (audio.src && audio.paused) {
      audio.play().catch(() => {
        showStatus("پخش صوت انجام نشد. دوباره تلاش کنید.");
      });
    } else {
      playCurrentAyah();
    }
  });
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    if (currentIndex < ayahs.length - 1) {
      currentIndex++;
      playCurrentAyah();
    }
  });
}

if (previousButton) {
  previousButton.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      playCurrentAyah();
    }
  });
}

if (audio) {
  audio.addEventListener("ended", () => {
    if (currentIndex < ayahs.length - 1) {
      currentIndex++;
      playCurrentAyah();
    } else {
      showStatus("قرائت این سوره به پایان رسید.");
    }
  });

  audio.addEventListener("error", () => {
    showStatus("بارگذاری صوت این آیه ناموفق بود.");
  });
}

if (reciterSelect) {
  reciterSelect.addEventListener("change", () => {
    if (ayahs.length && audio.src && !audio.paused) {
      playCurrentAyah();
    }
  });
}

// راه‌اندازی اولیه
loadReciters();
loadSurah();

// به‌روزرسانی برنامه
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
