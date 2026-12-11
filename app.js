
// دسترسی امن به ذخیره‌سازی؛ در حالت خصوصی/محدود برنامه متوقف نمی‌شود.
function appSafeGet(key) {
  try { return window.localStorage.getItem(key); } catch (_) { return null; }
}
function appSafeSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch (_) { return false; }
}
function appSafeRemove(key) {
  try { window.localStorage.removeItem(key); return true; } catch (_) { return false; }
}

const $ = (id) => document.getElementById(id);

// -------------------------
// تنظیمات قرآن و قاریان
// -------------------------

const surahSelect = $("surahSelect");

// فهرست کامل ۱۱۴ سوره، همسو با کتابخانه قرآن برنامه
const quranSurahCatalog = [
  ["1", "سوره حمد"],
  ["2", "سوره بقره"],
  ["3", "سوره آل‌عمران"],
  ["4", "سوره نساء"],
  ["5", "سوره مائده"],
  ["6", "سوره انعام"],
  ["7", "سوره اعراف"],
  ["8", "سوره انفال"],
  ["9", "سوره توبه"],
  ["10", "سوره یونس"],
  ["11", "سوره هود"],
  ["12", "سوره یوسف"],
  ["13", "سوره رعد"],
  ["14", "سوره ابراهیم"],
  ["15", "سوره حجر"],
  ["16", "سوره نحل"],
  ["17", "سوره اسراء"],
  ["18", "سوره کهف"],
  ["19", "سوره مریم"],
  ["20", "سوره طه"],
  ["21", "سوره انبیاء"],
  ["22", "سوره حج"],
  ["23", "سوره مؤمنون"],
  ["24", "سوره نور"],
  ["25", "سوره فرقان"],
  ["26", "سوره شعراء"],
  ["27", "سوره نمل"],
  ["28", "سوره قصص"],
  ["29", "سوره عنکبوت"],
  ["30", "سوره روم"],
  ["31", "سوره لقمان"],
  ["32", "سوره سجده"],
  ["33", "سوره احزاب"],
  ["34", "سوره سبأ"],
  ["35", "سوره فاطر"],
  ["36", "سوره یس"],
  ["37", "سوره صافات"],
  ["38", "سوره ص"],
  ["39", "سوره زمر"],
  ["40", "سوره غافر"],
  ["41", "سوره فصلت"],
  ["42", "سوره شوری"],
  ["43", "سوره زخرف"],
  ["44", "سوره دخان"],
  ["45", "سوره جاثیه"],
  ["46", "سوره احقاف"],
  ["47", "سوره محمد"],
  ["48", "سوره فتح"],
  ["49", "سوره حجرات"],
  ["50", "سوره ق"],
  ["51", "سوره ذاریات"],
  ["52", "سوره طور"],
  ["53", "سوره نجم"],
  ["54", "سوره قمر"],
  ["55", "سوره الرحمن"],
  ["56", "سوره واقعه"],
  ["57", "سوره حدید"],
  ["58", "سوره مجادله"],
  ["59", "سوره حشر"],
  ["60", "سوره ممتحنه"],
  ["61", "سوره صف"],
  ["62", "سوره جمعه"],
  ["63", "سوره منافقون"],
  ["64", "سوره تغابن"],
  ["65", "سوره طلاق"],
  ["66", "سوره تحریم"],
  ["67", "سوره ملک"],
  ["68", "سوره قلم"],
  ["69", "سوره حاقه"],
  ["70", "سوره معارج"],
  ["71", "سوره نوح"],
  ["72", "سوره جن"],
  ["73", "سوره مزمل"],
  ["74", "سوره مدثر"],
  ["75", "سوره قیامت"],
  ["76", "سوره انسان"],
  ["77", "سوره مرسلات"],
  ["78", "سوره نبأ"],
  ["79", "سوره نازعات"],
  ["80", "سوره عبس"],
  ["81", "سوره تکویر"],
  ["82", "سوره انفطار"],
  ["83", "سوره مطففین"],
  ["84", "سوره انشقاق"],
  ["85", "سوره بروج"],
  ["86", "سوره طارق"],
  ["87", "سوره اعلی"],
  ["88", "سوره غاشیه"],
  ["89", "سوره فجر"],
  ["90", "سوره بلد"],
  ["91", "سوره شمس"],
  ["92", "سوره لیل"],
  ["93", "سوره ضحی"],
  ["94", "سوره شرح"],
  ["95", "سوره تین"],
  ["96", "سوره علق"],
  ["97", "سوره قدر"],
  ["98", "سوره بینه"],
  ["99", "سوره زلزال"],
  ["100", "سوره عادیات"],
  ["101", "سوره قارعه"],
  ["102", "سوره تکاثر"],
  ["103", "سوره عصر"],
  ["104", "سوره همزه"],
  ["105", "سوره فیل"],
  ["106", "سوره قریش"],
  ["107", "سوره ماعون"],
  ["108", "سوره کوثر"],
  ["109", "سوره کافرون"],
  ["110", "سوره نصر"],
  ["111", "سوره مسد"],
  ["112", "سوره اخلاص"],
  ["113", "سوره فلق"],
  ["114", "سوره ناس"]
];

function populateSurahSelect() {
  if (!surahSelect) return;
  const previous = surahSelect.value || "19";
  const fragment = document.createDocumentFragment();
  quranSurahCatalog.forEach(([id, name]) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = name;
    fragment.appendChild(option);
  });
  surahSelect.replaceChildren(fragment);
  surahSelect.value = quranSurahCatalog.some(([id]) => id === previous) ? previous : "19";
}

// جست‌وجوی سریع سوره بر اساس نام فارسی/عربی یا شماره
const surahSearch = $("surahSearch");
function normalizeSurahSearch(value) {
  return String(value || "")
    .replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/سوره/g, "")
    .trim()
    .toLowerCase();
}
function filterSurahOptions() {
  if (!surahSelect) return;
  const query = normalizeSurahSearch(surahSearch?.value);
  const selected = surahSelect.value;
  const matches = quranSurahCatalog.filter(([id, name]) => {
    if (!query) return true;
    const normalizedName = normalizeSurahSearch(name);
    return id === query || id.includes(query) || normalizedName.includes(query);
  });
  const fragment = document.createDocumentFragment();
  matches.forEach(([id, name]) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = name;
    fragment.appendChild(option);
  });
  const selectedStillMatches = matches.some(([id]) => id === selected);
  if (matches.length && !selectedStillMatches) {
    const prompt = document.createElement("option");
    prompt.value = "";
    prompt.disabled = true;
    prompt.selected = true;
    prompt.textContent = "یک سوره را انتخاب کنید";
    fragment.appendChild(prompt);
  }
  if (!matches.length) {
    const option = document.createElement("option");
    option.disabled = true;
    option.textContent = "سوره‌ای پیدا نشد";
    fragment.appendChild(option);
  }
  surahSelect.replaceChildren(fragment);
  if (selectedStillMatches) surahSelect.value = selected;
}
const reciterSelect = $("reciterSelect");
const playButton = $("playQuran");
const previousButton = $("previousAyah");
const nextButton = $("nextAyah");
const audio = $("quranAudio");
const status = $("quranStatus");
const retrySurah = $("retrySurah");
const surahText = $("surahText");

const reciterStorageKey = "hamrah-madar-reciter";
const reciters = [
  { id: "ar.alafasy", name: "مشاری بن راشد العفاسی" },
  { id: "ar.sudais", name: "عبدالرحمن السدیس" },
  { id: "ar.husary", name: "محمود خلیل الحصری" },
  { id: "ar.minshawi", name: "محمد صدیق المنشاوی" }
];

let ayahs = [];
let currentIndex = 0;
let loading = false;
let loadRequestId = 0;
let playbackRequestId = 0;
let activeQuranAudioUrl = "";

function showStatus(message) {
  if (status) status.textContent = message;
  updatePlaybackControls();
}

// وضعیت دکمه‌ها همیشه با وضعیت واقعی صوت و آیات هماهنگ می‌ماند.
function updatePlaybackControls() {
  if (playButton) {
    const hasAudio = audio && audio.hasAttribute("src");
    const isPlaying = audio && !audio.paused;
    playButton.textContent = isPlaying ? "توقف قرائت" : (hasAudio ? "ادامه قرائت" : "پخش قرآن");
    const ariaLabelFa = isPlaying ? "توقف قرائت قرآن" : (hasAudio ? "ادامه قرائت قرآن" : "پخش قرائت قرآن");
    const ariaLabel = document.documentElement.lang === "en"
      ? (window.translateAppText?.(ariaLabelFa, "en") || ariaLabelFa)
      : ariaLabelFa;
    playButton.setAttribute("aria-label", ariaLabel);
    playButton.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    playButton.disabled = loading || !ayahs.length && !surahSelect?.value;
  }
  if (previousButton) previousButton.disabled = loading || !ayahs.length || currentIndex <= 0;
  if (nextButton) nextButton.disabled = loading || !ayahs.length || currentIndex >= ayahs.length - 1;
}

function setupReciters() {
  if (!reciterSelect) return;

  reciterSelect.replaceChildren();

  reciters.forEach((reciter) => {
    const option = document.createElement("option");
    option.value = reciter.id;
    option.textContent = reciter.name;
    reciterSelect.appendChild(option);
  });

  const savedReciter = appSafeGet(reciterStorageKey);
  reciterSelect.value = reciters.some((item) => item.id === savedReciter)
    ? savedReciter
    : "ar.alafasy";
}

// -------------------------
// دریافت متن سوره
// -------------------------

async function loadSurah() {
  if (!surahSelect || !surahText) return;

  const surahNumber = surahSelect.value;

  if (!surahNumber) return;

  const requestId = ++loadRequestId;
  playbackRequestId++;
  loading = true;
  if (retrySurah) {
    retrySurah.hidden = true;
    retrySurah.textContent = document.documentElement.lang === "en" ? "Retry loading surah" : "تلاش دوباره برای دریافت سوره";
  }
  audio.pause();
  activeQuranAudioUrl = "";
  audio.removeAttribute("src");
  audio.load();
  ayahs = [];
  currentIndex = 0;
  surahText.replaceChildren();

  showStatus("در حال دریافت آیات سوره...");

  try {
    const response = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,fa.makarem,en.sahih`
    );

    if (!response.ok) {
      throw new Error("خطا در دریافت متن و ترجمه سوره");
    }

    const result = await response.json();

    // اگر هنگام دریافت، سوره دیگری انتخاب شده باشد، پاسخ قدیمی نادیده گرفته می‌شود.
    if (requestId !== loadRequestId || surahSelect.value !== surahNumber) return;

    if (result.code !== 200 || !Array.isArray(result.data) || result.data.length < 3 ||
        !result.data[0]?.ayahs || !result.data[1]?.ayahs || !result.data[2]?.ayahs) {
      throw new Error("متن یا ترجمه سوره دریافت نشد");
    }

    const arabicEdition = result.data[0];
    const persianEdition = result.data[1];
    const englishEdition = result.data[2];
    if (arabicEdition.ayahs.length !== persianEdition.ayahs.length ||
        arabicEdition.ayahs.length !== englishEdition.ayahs.length) {
      throw new Error("تعداد آیات در متن و ترجمه‌ها یکسان نیست");
    }
    ayahs = arabicEdition.ayahs;

    const translationNote = document.createElement("p");
    translationNote.className = "quran-translation-source";
    translationNote.textContent = document.documentElement.lang === "en"
      ? "Translations: Persian — Naser Makarem Shirazi; English — Saheeh International. Translations are interpretations of the meaning, not the Arabic Quran text."
      : "ترجمه فارسی: ناصر مکارم شیرازی؛ ترجمه انگلیسی: صحیح اینترنشنال. ترجمه، برگردان معنای آیات است و متن عربی قرآن نیست.";
    surahText.appendChild(translationNote);

    ayahs.forEach((ayah, index) => {
      const verse = document.createElement("span");
      verse.className = "ayah";
      verse.dataset.index = index;
      verse.setAttribute("role", "button");
      verse.setAttribute("tabindex", "0");
      verse.setAttribute("aria-label", `انتخاب و پخش آیه ${ayah.numberInSurah}`);
      verse.setAttribute("aria-pressed", "false");

      const verseNumber = document.createElement("span");
      verseNumber.className = "ayah-number";
      verseNumber.setAttribute("aria-hidden", "true");
      verseNumber.dataset.numberValue = String(ayah.numberInSurah);
      verseNumber.textContent = new Intl.NumberFormat(document.documentElement.lang === "en" ? "en-US" : "fa-IR").format(ayah.numberInSurah);

      const arabicText = document.createElement("span");
      arabicText.className = "ayah-arabic";
      arabicText.lang = "ar";
      arabicText.dir = "rtl";
      arabicText.textContent = ayah.text;

      const persianTranslation = document.createElement("span");
      persianTranslation.className = "ayah-translation ayah-translation-fa";
      persianTranslation.lang = "fa";
      persianTranslation.dir = "rtl";
      persianTranslation.textContent = persianEdition.ayahs[index].text;

      const englishTranslation = document.createElement("span");
      englishTranslation.className = "ayah-translation ayah-translation-en";
      englishTranslation.lang = "en";
      englishTranslation.dir = "ltr";
      englishTranslation.textContent = englishEdition.ayahs[index].text;

      verse.append(
        arabicText,
        verseNumber,
        document.createTextNode(" ۞ "),
        persianTranslation,
        englishTranslation
      );

      surahText.appendChild(verse);
    });

    if (retrySurah) retrySurah.hidden = true;

    // در صورت ورود از مجموعه آیات، پس از بارگذاری به آیه درخواستی برو.
    const target = window.hamrahTargetAyah;
    if (target && target.surah === surahNumber) {
      const targetIndex = target.ayah - 1;
      const targetElement = surahText.querySelector(`[data-index="${targetIndex}"]`);
      if (targetElement) {
        currentIndex = targetIndex;
        highlightAyah();
      }
      window.hamrahTargetAyah = null;
    }

    showStatus(
      `سوره بارگذاری شد؛ ${ayahs.length} آیه`
    );

  } catch (error) {
    console.error(error);
    if (requestId === loadRequestId) {
      if (retrySurah) retrySurah.hidden = false;
      showStatus("دریافت سوره ناموفق بود؛ اتصال اینترنت را بررسی کن.");
    }
  } finally {
    if (requestId === loadRequestId) {
      loading = false;
      updatePlaybackControls();
    }
  }
}

// رفتن مستقیم به آیه با شماره؛ بدون شروع خودکار پخش
const ayahJumpInput = $("ayahJumpInput");
const ayahJumpButton = $("ayahJumpButton");
const ayahJumpStatus = $("ayahJumpStatus");

function normalizeAyahNumber(value) {
  return String(value || "")
    .replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .trim();
}

function jumpToAyah() {
  const raw = normalizeAyahNumber(ayahJumpInput?.value);
  const number = Number(raw);

  if (!raw || !Number.isInteger(number) || number < 1) {
    if (ayahJumpStatus) ayahJumpStatus.textContent = document.documentElement.lang === "en" ? "Enter a valid ayah number." : "شماره آیه معتبر وارد کن.";
    ayahJumpInput?.focus();
    return;
  }
  if (loading) {
    if (ayahJumpStatus) ayahJumpStatus.textContent = document.documentElement.lang === "en" ? "Please wait until the surah finishes loading." : "لطفاً تا پایان بارگذاری سوره صبر کن.";
    return;
  }
  if (!ayahs.length) {
    if (ayahJumpStatus) ayahJumpStatus.textContent = document.documentElement.lang === "en" ? "Load a surah first." : "ابتدا سوره را بارگذاری کن.";
    return;
  }
  if (number > ayahs.length) {
    if (ayahJumpStatus) {
      ayahJumpStatus.textContent = document.documentElement.lang === "en"
        ? `This surah has only ${ayahs.length} ayahs.`
        : `این سوره فقط ${ayahs.length} آیه دارد.`;
    }
    ayahJumpInput?.focus();
    return;
  }

  currentIndex = number - 1;
  highlightAyah();
  if (ayahJumpStatus) {
    const locale = document.documentElement.lang === "en" ? "en-US" : "fa-IR";
    ayahJumpStatus.textContent = document.documentElement.lang === "en"
      ? `Ayah ${new Intl.NumberFormat(locale).format(number)} selected; press Play to listen.`
      : `آیه ${new Intl.NumberFormat(locale).format(number)} انتخاب شد؛ برای شنیدن آن دکمه پخش را بزن.`;
  }
  updatePlaybackControls();
}

if (ayahJumpButton) ayahJumpButton.addEventListener("click", jumpToAyah);
if (ayahJumpInput) {
  ayahJumpInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      jumpToAyah();
    }
  });
}

// نشانک‌های آیات؛ ذخیره محلی روی همین دستگاه
const ayahBookmarksKey = "hamrah-madar-quran-bookmarks";
const saveAyahBookmarkButton = $("saveAyahBookmark");
const ayahBookmarksList = $("ayahBookmarks");
const bookmarkStatus = $("bookmarkStatus");
let ayahBookmarks = [];

function readAyahBookmarks() {
  try {
    const saved = JSON.parse(appSafeGet(ayahBookmarksKey) || "[]");
    ayahBookmarks = Array.isArray(saved) ? saved.filter(item =>
      item && /^\d+$/.test(String(item.surah)) &&
      Number.isInteger(Number(item.ayah)) && Number(item.ayah) > 0
    ) : [];
  } catch (_) {
    ayahBookmarks = [];
  }
}

function renderAyahBookmarks() {
  if (!ayahBookmarksList) return;
  ayahBookmarksList.replaceChildren();
  if (!ayahBookmarks.length) {
    const empty = document.createElement("p");
    empty.className = "bookmark-empty";
    empty.textContent = "هنوز آیه‌ای ذخیره نکرده‌ای.";
    ayahBookmarksList.appendChild(empty);
    return;
  }

  ayahBookmarks.forEach(item => {
    const card = document.createElement("div");
    card.className = "ayah-bookmark-item";
    const open = document.createElement("button");
    open.type = "button";
    open.className = "bookmark-open";
    open.textContent = `${item.name}؛ آیه ${item.ayah}`;
    open.addEventListener("click", () => {
      if (!surahSelect) return;
      if (surahSearch) surahSearch.value = "";
      filterSurahOptions();
      surahSelect.value = String(item.surah);
      if (surahSelect.value !== String(item.surah)) return;
      window.hamrahTargetAyah = { surah: String(item.surah), ayah: Number(item.ayah) };
      loadSurah();
      $("quran")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    open.textContent = document.documentElement.lang === "en"
      ? `${window.translateAppText?.(item.name, "en") || item.name}; Ayah ${item.ayah}`
      : `${item.name}؛ آیه ${item.ayah}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "bookmark-remove";
    remove.textContent = "حذف";
    remove.setAttribute("aria-label", document.documentElement.lang === "en"
      ? `Remove bookmark ${window.translateAppText?.(item.name, "en") || item.name}, ayah ${item.ayah}`
      : `حذف نشانک ${item.name} آیه ${item.ayah}`);
    remove.addEventListener("click", () => {
      ayahBookmarks = ayahBookmarks.filter(saved =>
        !(String(saved.surah) === String(item.surah) && Number(saved.ayah) === Number(item.ayah))
      );
      persistAyahBookmarks("نشانک حذف شد.");
    });
    const note = document.createElement("textarea");
    note.className = "bookmark-note";
    note.rows = 2;
    note.maxLength = 500;
    note.placeholder = document.documentElement.lang === "en"
      ? "Write a personal note about this ayah..."
      : "یادداشت یا حس خودت درباره این آیه را بنویس...";
    note.setAttribute("aria-label", document.documentElement.lang === "en"
      ? `Personal note for ${item.name}, ayah ${item.ayah}`
      : `یادداشت شخصی برای ${item.name} آیه ${item.ayah}`);
    note.value = item.note || "";
    const saveNote = document.createElement("button");
    saveNote.type = "button";
    saveNote.className = "bookmark-note-save";
    saveNote.textContent = document.documentElement.lang === "en" ? "Save note" : "ذخیره یادداشت";
    saveNote.addEventListener("click", () => {
      const savedItem = ayahBookmarks.find(saved =>
        String(saved.surah) === String(item.surah) && Number(saved.ayah) === Number(item.ayah)
      );
      if (!savedItem) return;
      savedItem.note = note.value.trim();
      persistAyahBookmarks(document.documentElement.lang === "en" ? "Note saved." : "یادداشت ذخیره شد.");
    });
    const details = document.createElement("div");
    details.className = "bookmark-note-area";
    details.append(note, saveNote);
    card.append(open, remove, details);
    ayahBookmarksList.appendChild(card);
  });
}

function persistAyahBookmarks(message) {
  if (!appSafeSet(ayahBookmarksKey, JSON.stringify(ayahBookmarks))) {
    if (bookmarkStatus) bookmarkStatus.textContent = "ذخیره‌سازی در این مرورگر در دسترس نیست.";
    return false;
  }
  if (bookmarkStatus) bookmarkStatus.textContent = message;
  renderAyahBookmarks();
  return true;
}

if (saveAyahBookmarkButton) {
  saveAyahBookmarkButton.addEventListener("click", () => {
    if (!ayahs.length || loading) {
      if (bookmarkStatus) bookmarkStatus.textContent = "ابتدا یک سوره را بارگذاری و آیه‌ای را انتخاب کن.";
      return;
    }
    const ayah = ayahs[currentIndex];
    const surahId = String(surahSelect?.value || "");
    const surahName = quranSurahCatalog.find(([id]) => id === surahId)?.[1] || `سوره ${surahId}`;
    if (ayahBookmarks.some(item => String(item.surah) === surahId && Number(item.ayah) === Number(ayah.numberInSurah))) {
      if (bookmarkStatus) bookmarkStatus.textContent = "این آیه قبلاً ذخیره شده است.";
      return;
    }
    ayahBookmarks.unshift({
      surah: surahId,
      name: surahName,
      ayah: Number(ayah.numberInSurah),
      text: ayah.text
    });
    persistAyahBookmarks("آیه به نشانک‌ها اضافه شد.");
  });
}

readAyahBookmarks();
renderAyahBookmarks();

// -------------------------
// نمایش آیه جاری
// -------------------------

function highlightAyah() {
  if (!surahText) return;

  surahText.querySelectorAll(".ayah").forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
    item.removeAttribute("aria-current");
  });

  const current = surahText.querySelector(
    `[data-index="${currentIndex}"]`
  );

  if (current) {
    current.classList.add("active");
    current.setAttribute("aria-pressed", "true");
    current.setAttribute("aria-current", "location");
    current.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center"
    });
  }
}

// انتخاب مستقیم آیه با لمس متن یا صفحه‌کلید
if (surahText) {
  const playSelectedAyah = (target) => {
    const verse = target.closest(".ayah");
    if (!verse || !surahText.contains(verse)) return;
    const index = Number(verse.dataset.index);
    if (!Number.isInteger(index) || index < 0 || index >= ayahs.length) return;
    currentIndex = index;
    playCurrentAyah();
  };

  surahText.addEventListener("click", (event) => {
    playSelectedAyah(event.target);
  });

  surahText.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const verse = event.target.closest(".ayah");
    if (!verse) return;
    event.preventDefault();
    playSelectedAyah(verse);
  });
}

// -------------------------
// پخش صوت هر آیه
// -------------------------

async function playCurrentAyah() {
  if (loading) {
    showStatus("لطفاً صبر کن تا سوره بارگذاری شود.");
    return;
  }

  if (!ayahs.length) {
    showStatus("ابتدا سوره را بارگذاری کن.");
    await loadSurah();

    if (!ayahs.length) return;
  }

  if (currentIndex >= ayahs.length) {
    showStatus("قرائت سوره به پایان رسید.");
    audio.pause();
    return;
  }

  const reciter = reciterSelect.value;
  const ayah = ayahs[currentIndex];

  if (!reciter || !ayah?.number) {
    showStatus("قاری یا آیه انتخاب نشده است.");
    return;
  }

  // کیفیت پیش‌فرض ارائه‌دهنده برای قرائت سدیس ۱۹۲ و برای سه قاری دیگر ۱۲۸ کیلوبیت است.
  const bitrate = reciter === "ar.sudais" ? 192 : 128;
  const audioUrl =
    `https://cdn.islamic.network/quran/audio/${bitrate}/${reciter}/${ayah.number}.mp3`;
  const requestId = ++playbackRequestId;
  if (retrySurah) retrySurah.hidden = true;

  audio.pause();
  activeQuranAudioUrl = audioUrl;
  audio.src = audioUrl;
  audio.load();

  highlightAyah();

  showStatus(
    `در حال پخش آیه ${ayah.numberInSurah}...`
  );

  try {
    await audio.play();
  } catch (error) {
    // رد شدن play قدیمی پس از انتخاب آیه/سوره تازه، خطای واقعی پخش نیست.
    if (requestId !== playbackRequestId || error?.name === "AbortError") return;
    console.error("Audio playback error:", error);
    if (retrySurah) {
      retrySurah.hidden = false;
      retrySurah.textContent = document.documentElement.lang === "en" ? "Retry audio for this ayah" : "تلاش دوباره برای پخش این آیه";
    }
    showStatus(
      "پخش صدا انجام نشد. اینترنت یا دسترسی به فایل صوتی را بررسی کن."
    );
  }
}

// -------------------------
// دکمه‌های پخش و حرکت آیات
// -------------------------

if (playButton) {
  playButton.addEventListener("click", async () => {
    if (!audio.paused) {
      audio.pause();
      showStatus("قرائت متوقف شد.");
      return;
    }

    // اگر آیه فقط متوقف شده، از همان نقطه ادامه بده؛ از ابتدا پخش نکن.
    if (audio.hasAttribute("src") && ayahs.length) {
      // در برخی مرورگرهای موبایل ended/currentTime دیر به‌روزرسانی می‌شود.
      if (audio.ended || (Number.isFinite(audio.duration) && audio.currentTime >= audio.duration)) {
        try { audio.currentTime = 0; } catch (_) {}
      }
      const requestId = ++playbackRequestId;
      try {
        await audio.play();
        if (requestId === playbackRequestId) {
          showStatus(`در حال پخش آیه ${ayahs[currentIndex]?.numberInSurah || ""}...`);
        }
      } catch (error) {
        if (requestId !== playbackRequestId || error?.name === "AbortError") return;
        console.error("Audio resume error:", error);
        if (retrySurah) {
          retrySurah.hidden = false;
          retrySurah.textContent = document.documentElement.lang === "en" ? "Retry audio for this ayah" : "تلاش دوباره برای پخش این آیه";
        }
        showStatus("پخش صدا انجام نشد. اینترنت یا دسترسی به فایل صوتی را بررسی کن.");
      }
      return;
    }

    playCurrentAyah();
  });
}

if (previousButton) {
  previousButton.addEventListener("click", () => {
    if (!ayahs.length) {
      showStatus("ابتدا سوره را بارگذاری کن.");
      return;
    }

    if (currentIndex === 0) {
      showStatus("این نخستین آیه سوره است.");
      return;
    }

    currentIndex--;
    playCurrentAyah();
  });
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    if (!ayahs.length) {
      showStatus("ابتدا سوره را بارگذاری کن.");
      return;
    }

    if (currentIndex >= ayahs.length - 1) {
      showStatus("به آخرین آیه سوره رسیده‌ای.");
      return;
    }

    currentIndex++;
    playCurrentAyah();
  });
}

// رویدادهای رسانه فقط برای فایل صوتیِ درخواست جاری معتبرند.
function isCurrentQuranAudio() {
  if (!activeQuranAudioUrl || audio.getAttribute("src") !== activeQuranAudioUrl) return false;
  if (!audio.currentSrc) return true;
  try { return audio.currentSrc === new URL(activeQuranAudioUrl, document.baseURI).href; }
  catch (_) { return audio.currentSrc === activeQuranAudioUrl; }
}

// رفتن خودکار به آیه بعد
audio.addEventListener("ended", () => {
  if (!isCurrentQuranAudio()) return;
  if (currentIndex < ayahs.length - 1) {
    currentIndex++;
    playCurrentAyah();
  } else {
    showStatus("قرائت سوره به پایان رسید.");
  }
});

audio.addEventListener("error", () => {
  if (!isCurrentQuranAudio()) return;
  if (retrySurah) {
    retrySurah.hidden = false;
    retrySurah.textContent = document.documentElement.lang === "en" ? "Retry audio for this ayah" : "تلاش دوباره برای پخش این آیه";
  }
  showStatus("فایل صوتی دریافت نشد؛ می‌توانی دوباره تلاش کنی یا قاری دیگری را انتخاب کنی.");
});

audio.addEventListener("waiting", () => {
  if (isCurrentQuranAudio()) showStatus("در حال دریافت فایل صوتی آیه...");
});

audio.addEventListener("playing", () => {
  if (!isCurrentQuranAudio()) return;
  if (retrySurah) {
    retrySurah.hidden = true;
    retrySurah.textContent = document.documentElement.lang === "en" ? "Retry loading surah" : "تلاش دوباره برای دریافت سوره";
  }
  const ayah = ayahs[currentIndex];
  if (ayah) showStatus(`در حال پخش آیه ${ayah.numberInSurah}...`);
});

audio.addEventListener("pause", () => {
  if (isCurrentQuranAudio() && !audio.ended && audio.currentTime > 0) {
    showStatus("قرائت متوقف شد.");
  }
});

// تلاش دوباره پس از خطای دریافت متن سوره
if (retrySurah) {
  retrySurah.addEventListener("click", () => {
    if (ayahs.length && activeQuranAudioUrl) playCurrentAyah();
    else loadSurah();
  });
}

document.addEventListener("languagechange", () => {
  if (!retrySurah || retrySurah.hidden) return;
  const isAudioRetry = Boolean(ayahs.length && activeQuranAudioUrl);
  retrySurah.textContent = document.documentElement.lang === "en"
    ? (isAudioRetry ? "Retry audio for this ayah" : "Retry loading surah")
    : (isAudioRetry ? "تلاش دوباره برای پخش این آیه" : "تلاش دوباره برای دریافت سوره");
});

// جست‌وجوی سوره بدون نیاز به پیمایش فهرست بلند
if (surahSearch) surahSearch.addEventListener("input", filterSurahOptions);

// تغییر سوره
if (surahSelect) {
  surahSelect.addEventListener("change", loadSurah);
}

// تغییر قاری
if (reciterSelect) {
  reciterSelect.addEventListener("change", () => {
    appSafeSet(reciterStorageKey, reciterSelect.value);
    playbackRequestId++;
    audio.pause();
    activeQuranAudioUrl = "";
    audio.removeAttribute("src");
    audio.load();
    showStatus("قاری تغییر کرد؛ برای پخش دوباره دکمه پخش را بزن.");
  });
}

// -------------------------
// شمارنده چله‌های انتخابی؛ پیشرفت هر چله جداگانه نگهداری می‌شود
const chelehItems = {
  komayl: "چله دعای کمیل",
  nudba: "چله دعای ندبه",
  ashura: "چله زیارت عاشورا",
  tawassul: "چله دعای توسل",
  jamiakabira: "چله زیارت جامعه کبیره",
  samat: "چله دعای سمات",
  ahd: "چله دعای عهد"
};
const selectedKey = "hamrah-madar-selected-cheleh";
let selectedCheleh = appSafeGet(selectedKey) || "";
const choices = $("chelehChoices");
const counter = $("chelehCounter");
const selectedTitle = $("selectedChelehTitle");
const count = $("count");
const bar = $("progressBar");
const markDay = $("markDay");
const resetDays = $("resetDays");
const chelehStatus = $("chelehStatus");
const storageProbeKey = "hamrah-madar-storage-probe";
const storageAvailable = appSafeSet(storageProbeKey, "1") && appSafeRemove(storageProbeKey);
let days = 0;
let recordedDates = [];

function getLocalDateKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
}
function loadSelectedCheleh() {
  const prefix = `hamrah-madar-cheleh-${selectedCheleh}`;
  days = Math.min(40, Math.max(0, Number.parseInt(appSafeGet(prefix + "-days") || "0",10) || 0));
  try {
    const dates = JSON.parse(appSafeGet(prefix + "-dates") || "[]");
    recordedDates = Array.isArray(dates) ? [...new Set(dates.filter(v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v)))] : [];
  } catch (_) { recordedDates = []; }
  days = Math.max(days, Math.min(40, recordedDates.length));
}
function renderDays() {
  const todayDone = recordedDates.includes(getLocalDateKey());
  if (count) count.textContent = new Intl.NumberFormat(document.documentElement.lang === "en" ? "en-US" : "fa-IR").format(days);
  if (bar) bar.style.width = Math.min(days / 40 * 100, 100) + "%";
  if (markDay) {
    markDay.disabled = days >= 40 || todayDone || !storageAvailable;
    markDay.textContent = days >= 40 ? "چله کامل شد" : todayDone ? "امروز ثبت شده" : "ثبت امروز";
  }
  if (resetDays) resetDays.disabled = !storageAvailable;
}
function chooseCheleh(id) {
  if (!chelehItems[id]) return;
  selectedCheleh = id;
  appSafeSet(selectedKey, id);
  loadSelectedCheleh();
  if (selectedTitle) selectedTitle.textContent = chelehItems[id];
  if (counter) counter.hidden = false;
  if (choices) choices.querySelectorAll("[data-cheleh]").forEach(button => {
    const active = button.dataset.cheleh === id;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (chelehStatus) chelehStatus.textContent = storageAvailable ? "پیشرفت این چله روی همین دستگاه نگهداری می‌شود." : "ذخیره‌سازی در این مرورگر در دسترس نیست.";
  renderDays();
}
if (choices) {
  choices.addEventListener("click", event => {
    const button = event.target.closest("[data-cheleh]");
    if (button) chooseCheleh(button.dataset.cheleh);
  });
}
if (selectedCheleh && chelehItems[selectedCheleh]) chooseCheleh(selectedCheleh);
if (markDay) markDay.addEventListener("click", () => {
  const today = getLocalDateKey();
  if (!selectedCheleh || days >= 40 || recordedDates.includes(today)) return;
  const prefix = `hamrah-madar-cheleh-${selectedCheleh}`;
  const nextDates = [...recordedDates, today];
  const saved = appSafeSet(prefix + "-dates", JSON.stringify(nextDates)) && appSafeSet(prefix + "-days", String(Math.min(40,days+1)));
  if (!saved) { if (chelehStatus) chelehStatus.textContent = "ذخیره روز انجام نشد؛ فضای ذخیره‌سازی مرورگر را بررسی کن."; return; }
  recordedDates = nextDates; days = Math.min(40,days+1);
  if (chelehStatus) chelehStatus.textContent = "امروز ثبت شد.";
  renderDays();
});
if (resetDays) resetDays.addEventListener("click", () => {
  if (!selectedCheleh || !confirm(window.translateAppText ? window.translateAppText("پیشرفت این چله از ابتدا شروع شود؟") : "پیشرفت این چله از ابتدا شروع شود؟")) return;
  const prefix = `hamrah-madar-cheleh-${selectedCheleh}`;
  if (!appSafeSet(prefix + "-dates","[]") || !appSafeSet(prefix + "-days","0")) {
    if (chelehStatus) chelehStatus.textContent = "بازنشانی ذخیره نشد؛ فضای ذخیره‌سازی مرورگر را بررسی کن.";
    return;
  }
  days = 0; recordedDates = [];
  if (chelehStatus) chelehStatus.textContent = "این چله از ابتدا آغاز شد.";
  renderDays();
});

// جابه‌جایی میان بخش‌های برنامه، پخش قرآن را متوقف می‌کند.
document.addEventListener("hamrah:sectionchange", () => {
  playbackRequestId++;
  if (audio && !audio.paused) audio.pause();
});

// پیوندهای داخلی، تغییر بخش را به هر دو پخش‌کننده اعلام می‌کنند.
document.addEventListener("click", event => {
  const link = event.target instanceof Element
    ? event.target.closest('a[href^="#"]')
    : null;
  if (!link) return;
  const targetId = link.getAttribute("href").slice(1);
  if (!targetId || !document.getElementById(targetId)) return;
  document.dispatchEvent(new CustomEvent("hamrah:sectionchange", {
    detail: { targetId }
  }));
});

// راه‌اندازی اولیه
// -------------------------

populateSurahSelect();
setupReciters();
updatePlaybackControls();
renderDays();

// اگر برنامه هنگام نیمه‌شب باز مانده باشد، وضعیت ثبت روز تازه شود.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    playbackRequestId++;
    if (audio && !audio.paused) audio.pause();
    return;
  }
  renderDays();
});

// در خروج صفحه یا رفتن به صفحه‌ای دیگر، پخش قرآن حتی در صورت اجرا نشدن
// رویداد visibilitychange نیز متوقف می‌شود.
window.addEventListener("pagehide", () => {
  playbackRequestId++;
  if (audio && !audio.paused) audio.pause();
});
window.addEventListener("focus", renderDays);

// دفترچه شخصی مادرانه؛ یادداشت‌ها فقط در حافظه محلی همین دستگاه ذخیره می‌شوند.
(() => {
  const diaryKey = "hamrah-madar-mother-diary";
  const form = $("diaryForm");
  const dateInput = $("diaryDate");
  const titleInput = $("diaryTitle");
  const textInput = $("diaryText");
  const entriesBox = $("diaryEntries");
  const status = $("diaryStatus");
  const countLabel = $("diaryCount");
  const saveButton = $("diarySave");
  const cancelButton = $("diaryCancel");
  const dueDateInput = $("pregnancyDueDate");
  const pregnancyProgress = $("pregnancyProgress");
  const monthGrid = $("pregnancyMonthGrid");
  const monthFilter = $("diaryMonthFilter");
  const dueDateKey = "hamrah-madar-pregnancy-due-date";
  if (!form || !dateInput || !textInput || !entriesBox) return;

  let entries = [];
  let editingId = null;
  const isEnglish = () => document.documentElement.lang === "en";
  const tr = (fa, en) => isEnglish() ? en : fa;
  const today = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  };
  const dateDays = value => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
    const [year, month, day] = value.split("-").map(Number);
    if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) return NaN;
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return NaN;
    return Math.floor(date.getTime() / 86400000);
  };
  const getPregnancyInfo = value => {
    const due = dueDateInput?.value || appSafeGet(dueDateKey) || "";
    const dueDays = dateDays(due);
    const entryDays = dateDays(value);
    if (!Number.isFinite(dueDays) || !Number.isFinite(entryDays)) return null;
    const gestationalDays = entryDays - (dueDays - 280);
    if (gestationalDays < 0 || gestationalDays > 280) return null;
    return {
      days: gestationalDays,
      week: Math.min(40, Math.floor(gestationalDays / 7) + 1),
      day: gestationalDays % 7,
      month: Math.min(9, Math.floor(gestationalDays / (280 / 9)) + 1)
    };
  };
  function renderPregnancyProgress() {
    if (!pregnancyProgress) return;
    const dueValue = dueDateInput?.value || appSafeGet(dueDateKey) || "";
    const hasValidDueDate = Number.isFinite(dateDays(dueValue));
    const info = hasValidDueDate ? getPregnancyInfo(today()) : null;
    pregnancyProgress.textContent = info
      ? tr(`اکنون حدود هفته ${info.week} و ${info.day} روز بارداری هستی؛ ماه ${info.month}.`,
          `Estimated: week ${info.week}, day ${info.day} of pregnancy; month ${info.month}.`)
      : !hasValidDueDate
        ? tr("برای نمایش هفته و ماه بارداری، تاریخ تقریبی زایمان را وارد کن.",
            "Enter your estimated due date to see your approximate pregnancy week and month.")
        : tr("با تاریخ زایمان ثبت‌شده، امروز بیرون از بازه محاسبه تقریبی ۰ تا ۴۰ هفته است؛ لطفاً تاریخ را بررسی کن.",
            "With the saved due date, today falls outside the estimated 0–40 week range. Please check the date.");
    if (monthGrid) monthGrid.querySelectorAll("[data-pregnancy-month]").forEach(button => {
      const active = !!info && Number(button.dataset.pregnancyMonth) === info.month;
      button.classList.toggle("current", active);
      button.setAttribute("aria-current", active ? "date" : "false");
    });
  }

  const calendarDays = $("pregnancyCalendarDays");
  const calendarTitle = $("pregnancyCalendarTitle");
  const calendarSelectedDate = $("pregnancySelectedDate");
  const calendarPrev = $("pregnancyPrevMonth");
  const calendarNext = $("pregnancyNextMonth");
  const calendarNow = new Date();
  let calendarMonth = new Date(calendarNow.getFullYear(), calendarNow.getMonth(), 1);
  let selectedCalendarDate = today();
  const formatCalendarDate = value => {
    const date = new Date(value + "T12:00:00");
    return date.toLocaleDateString(isEnglish() ? "en-US" : "fa-IR", {
      year: "numeric", month: "long", day: "numeric"
    });
  };
  function renderPregnancyCalendar() {
    if (!calendarDays || !calendarTitle) return;
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    calendarTitle.textContent = calendarMonth.toLocaleDateString(isEnglish() ? "en-US" : "fa-IR", {
      year: "numeric", month: "long"
    });
    calendarDays.replaceChildren();
    const firstWeekday = (new Date(year, month, 1).getDay() + 1) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let blank = 0; blank < firstWeekday; blank++) {
      const spacer = document.createElement("span");
      spacer.className = "calendar-day-empty";
      spacer.setAttribute("aria-hidden", "true");
      calendarDays.appendChild(spacer);
    }
    const dueValue = dueDateInput?.value || appSafeGet(dueDateKey) || "";
    const dueDays = dateDays(dueValue);
    const lmpDays = Number.isFinite(dueDays) ? dueDays - 280 : NaN;
    const todayValue = today();
    const memoryDates = new Set(entries.map(entry => entry.date));
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const value = year + "-" + String(month + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
      const dayNumber = Math.floor(Date.UTC(year, month, day) / 86400000);
      const isPregnancyDay = Number.isFinite(lmpDays) && dayNumber >= lmpDays && dayNumber <= lmpDays + 280;
      const gestationalDay = isPregnancyDay ? dayNumber - lmpDays : -1;
      const week = isPregnancyDay ? Math.min(40, Math.floor(gestationalDay / 7) + 1) : 0;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pregnancy-calendar-day";
      button.dataset.calendarDate = value;
      button.textContent = String(day).replace(/\d/g, digit => isEnglish() ? digit : "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
      if (value === todayValue) button.classList.add("is-today");
      if (value === selectedCalendarDate) button.classList.add("is-selected");
      if (isPregnancyDay) button.classList.add("is-pregnancy-day");
      if (memoryDates.has(value)) button.classList.add("has-memory");
      const description = formatCalendarDate(value);
      const pregnancyLabel = isPregnancyDay
        ? tr(`، هفته ${week} بارداری`, `, pregnancy week ${week}`) : "";
      const memoryLabel = memoryDates.has(value)
        ? tr("، دارای خاطره ثبت‌شده", ", memory saved") : "";
      button.setAttribute("aria-label", description + pregnancyLabel + memoryLabel);
      button.title = description + pregnancyLabel + memoryLabel;
      calendarDays.appendChild(button);
    }
    if (calendarSelectedDate) {
      const selectedInfo = getPregnancyInfo(selectedCalendarDate);
      calendarSelectedDate.textContent = selectedInfo
        ? tr(`${formatCalendarDate(selectedCalendarDate)}؛ هفته ${selectedInfo.week} و ${selectedInfo.day} روز بارداری، ماه ${selectedInfo.month}`,
            `${formatCalendarDate(selectedCalendarDate)}; pregnancy week ${selectedInfo.week}, day ${selectedInfo.day}, month ${selectedInfo.month}`)
        : tr(`${formatCalendarDate(selectedCalendarDate)} انتخاب شده است.`,
            `${formatCalendarDate(selectedCalendarDate)} selected.`);
    }
    if (calendarPrev) calendarPrev.disabled = year <= 1900 && month === 0;
    if (calendarNext) calendarNext.disabled = year >= 2100 && month === 11;
  }
  if (calendarPrev) calendarPrev.addEventListener("click", () => {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
    renderPregnancyCalendar();
  });
  if (calendarNext) calendarNext.addEventListener("click", () => {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
    renderPregnancyCalendar();
  });
  document.addEventListener("languagechange", renderPregnancyCalendar);
  if (calendarDays) calendarDays.addEventListener("click", event => {
    const button = event.target.closest("[data-calendar-date]");
    if (!button) return;
    selectedCalendarDate = button.dataset.calendarDate;
    if (dateInput) {
      dateInput.value = selectedCalendarDate;
      saveDiaryDraft();
    }
    renderPregnancyCalendar();
    if (status) status.textContent = tr("تاریخ انتخاب‌شده برای ثبت خاطره آماده است.", "The selected date is ready for your memory.");
  });

  try {
    const saved = JSON.parse(appSafeGet(diaryKey) || "[]");
    entries = Array.isArray(saved) ? saved.filter(item =>
      item && Number.isFinite(Number(item.id)) &&
      Number.isFinite(dateDays(item.date)) && typeof item.text === "string"
    ) : [];
  } catch (_) { entries = []; }

  function saveEntries(message) {
    if (!appSafeSet(diaryKey, JSON.stringify(entries))) {
      if (status) status.textContent = tr("ذخیره‌سازی در این مرورگر در دسترس نیست.", "Saving is unavailable in this browser.");
      return false;
    }
    if (status) status.textContent = message;
    renderEntries();
    return true;
  }

  const diaryDraftKey = "hamrah-madar-mother-diary-draft";

  function saveDiaryDraft() {
    const draft = {
      date: dateInput.value || today(),
      title: titleInput?.value || "",
      text: textInput.value || "",
      editingId
    };
    if (!draft.title.trim() && !draft.text.trim()) {
      appSafeRemove(diaryDraftKey);
      return;
    }
    const saved = appSafeSet(diaryDraftKey, JSON.stringify(draft));
    if (status) status.textContent = saved
      ? tr("پیش‌نویس به‌طور خودکار روی همین دستگاه ذخیره شد.", "Draft saved automatically on this device.")
      : tr("ذخیره خودکار در این مرورگر در دسترس نیست؛ متن را ثبت کن.", "Autosave is unavailable; please save your memory manually.");
  }

  function clearDiaryDraft() {
    appSafeRemove(diaryDraftKey);
  }

  function resetForm() {
    editingId = null;
    clearDiaryDraft();
    form.reset();
    dateInput.value = today();
    if (saveButton) saveButton.textContent = tr("ذخیره خاطره", "Save memory");
    if (cancelButton) cancelButton.hidden = true;
  }

  function renderEntries() {
    renderPregnancyCalendar();
    entriesBox.replaceChildren();
    const allSorted = [...entries].sort((a,b) => b.date.localeCompare(a.date) || Number(b.id)-Number(a.id));
    const filterValue = monthFilter?.value || "all";
    const sorted = allSorted.filter(entry => {
      const info = getPregnancyInfo(entry.date);
      if (filterValue === "all") return true;
      if (filterValue === "none") return !info;
      return !!info && String(info.month) === filterValue;
    });
    if (countLabel) countLabel.textContent = tr(`${sorted.length} از ${entries.length} خاطره`, `${sorted.length} of ${entries.length} memories`);
    if (!sorted.length) {
      const empty = document.createElement("p");
      empty.className = "diary-empty";
      empty.textContent = sorted.length === 0 && entries.length > 0
        ? tr("برای این ماه هنوز خاطره‌ای ثبت نشده است.", "There are no memories for this month yet.")
        : tr("هنوز خاطره‌ای ثبت نکرده‌ای. هر وقت دلت خواست، اولین یادگاری‌ات را بنویس.", "No memories yet. Whenever you feel ready, write your first keepsake.");
      entriesBox.appendChild(empty);
      return;
    }
    sorted.forEach(entry => {
      const card = document.createElement("article");
      card.className = "diary-entry";
      const heading = document.createElement("div");
      heading.className = "diary-entry-heading";
      const title = document.createElement("h4");
      title.textContent = entry.title || tr("یک لحظه از روزهای من", "A moment from my days");
      const date = document.createElement("time");
      date.dateTime = entry.date;
      const parsed = new Date(entry.date + "T12:00:00");
      date.textContent = Number.isNaN(parsed.getTime()) ? entry.date : parsed.toLocaleDateString(isEnglish() ? "en-US" : "fa-IR");
      heading.append(title, date);
      const info = getPregnancyInfo(entry.date);
      const monthTag = document.createElement("span");
      monthTag.className = "diary-month-tag";
      monthTag.textContent = info
        ? tr(`ماه ${info.month} بارداری`, `Pregnancy month ${info.month}`)
        : tr("ماه بارداری مشخص نیست", "Pregnancy month not set");
      heading.appendChild(monthTag);
      const body = document.createElement("p");
      body.className = "diary-entry-text";
      body.textContent = entry.text;
      const actions = document.createElement("div");
      actions.className = "diary-entry-actions";
      const edit = document.createElement("button");
      edit.type = "button";
      edit.textContent = tr("ویرایش", "Edit");
      edit.addEventListener("click", () => {
        editingId = Number(entry.id);
        dateInput.value = entry.date;
        titleInput.value = entry.title || "";
        textInput.value = entry.text;
        saveButton.textContent = tr("ذخیره تغییرات", "Save changes");
        cancelButton.hidden = false;
        saveDiaryDraft();
        form.scrollIntoView({ behavior: "smooth", block: "center" });
        textInput.focus();
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "diary-delete";
      remove.textContent = tr("حذف", "Delete");
      remove.addEventListener("click", () => {
        if (!window.confirm(tr("این خاطره حذف شود؟", "Delete this memory?"))) return;
        const previous = entries;
        entries = entries.filter(item => Number(item.id) !== Number(entry.id));
        if (saveEntries(tr("خاطره حذف شد.", "Memory deleted."))) {
          if (editingId === Number(entry.id)) resetForm();
        } else {
          entries = previous;
          renderEntries();
        }
      });
      actions.append(edit, remove);
      card.append(heading, body, actions);
      entriesBox.appendChild(card);
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const textValue = textInput.value.trim();
    if (!Number.isFinite(dateDays(dateInput.value)) || !textValue) {
      if (status) status.textContent = tr("لطفاً یک تاریخ معتبر و متن خاطره را وارد کن.", "Please enter a valid date and memory.");
      dateInput.focus();
      return;
    }
    if (editingId !== null) {
      const target = entries.find(item => Number(item.id) === editingId);
      if (!target) { resetForm(); return; }
      target.date = dateInput.value;
      target.title = titleInput.value.trim();
      target.text = textValue;
      if (saveEntries(tr("خاطره ویرایش و ذخیره شد.", "Memory updated and saved."))) resetForm();
      return;
    }
    entries.push({ id: Date.now(), date: dateInput.value, title: titleInput.value.trim(), text: textValue });
    if (saveEntries(tr("خاطره‌ات با موفقیت ذخیره شد.", "Your memory was saved."))) resetForm();
  });

  if (cancelButton) cancelButton.addEventListener("click", () => {
    resetForm();
    if (status) status.textContent = tr("ویرایش لغو شد.", "Editing cancelled.");
  });

  dateInput.value = today();
  try {
    const draft = JSON.parse(appSafeGet(diaryDraftKey) || "null");
    if (draft && typeof draft === "object") {
      dateInput.value = typeof draft.date === "string" && draft.date ? draft.date : today();
      if (titleInput) titleInput.value = typeof draft.title === "string" ? draft.title : "";
      textInput.value = typeof draft.text === "string" ? draft.text : "";
      const draftEditingId = Number(draft.editingId);
      if (Number.isFinite(draftEditingId) && entries.some(item => Number(item.id) === draftEditingId)) {
        editingId = draftEditingId;
        if (saveButton) saveButton.textContent = tr("ذخیره تغییرات", "Save changes");
        if (cancelButton) cancelButton.hidden = false;
      }
      if (status && (textInput.value.trim() || titleInput?.value.trim())) {
        status.textContent = tr("پیش‌نویس ذخیره‌شده بازیابی شد؛ می‌توانی ادامه بدهی.", "Saved draft restored; you can continue.");
      }
    }
  } catch (_) { appSafeRemove(diaryDraftKey); }
  [dateInput, titleInput, textInput].filter(Boolean).forEach(input => {
    input.addEventListener("input", saveDiaryDraft);
    input.addEventListener("change", saveDiaryDraft);
  });
  if (dueDateInput) {
    dueDateInput.value = appSafeGet(dueDateKey) || "";
    dueDateInput.addEventListener("change", () => {
      if (dueDateInput.value && !Number.isFinite(dateDays(dueDateInput.value))) {
        dueDateInput.value = "";
        appSafeRemove(dueDateKey);
        if (status) status.textContent = tr("تاریخ زایمان معتبر نیست؛ لطفاً دوباره بررسی کن.", "That due date is not valid. Please check it.");
      } else if (dueDateInput.value) {
        appSafeSet(dueDateKey, dueDateInput.value);
      } else {
        appSafeRemove(dueDateKey);
      }
      renderPregnancyProgress();
      renderEntries();
    });
  }
  if (monthFilter) monthFilter.addEventListener("change", renderEntries);
  if (monthGrid) monthGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-pregnancy-month]");
    if (!button) return;
    const month = Number(button.dataset.pregnancyMonth);
    window.dispatchEvent(new CustomEvent("hamrah-open-pregnancy-month", { detail: { month } }));
  });
  renderPregnancyProgress();
  renderEntries();
  document.addEventListener("languagechange", () => { renderPregnancyProgress(); renderEntries(); });
  const diaryLanguageObserver = new MutationObserver(() => { renderPregnancyProgress(); renderEntries(); });
  diaryLanguageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
 
loadSurah();
