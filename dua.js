
const section = document.getElementById("duas");

const duaItems = {
  kumayl: {
    title: "دعای کمیل",
    audio: "https://mp3.duas.org/mohd_naqvi/kumayl_new.mp3",
    arabic: "اللّٰهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ",
    translation: "خدایا، از تو درخواست می‌کنم به رحمتت که همه چیز را فراگرفته است.",
    source: "https://shaheedmudassir.com/fa/library/kumayl"
  },
  tawassul: {
    title: "دعای توسل",
    audio: "https://mp3.duas.org/mohd_naqvi/tawwasul.mp3",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ وَأَتَوَجَّهُ إِلَيْكَ بِنَبِيِّكَ نَبِيِّ الرَّحْمَةِ",
    translation: "خدایا، از تو درخواست می‌کنم و به‌سوی تو روی می‌آورم به‌وسیله پیامبرت، پیامبر رحمت.",
    source: "https://shaheedmudassir.com/fa/library/tawassul"
  },
  nudba: {
    title: "دعای ندبه",
    audio: "https://mp3.duas.org/mohd_naqvi/nudba.mp3",
    arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ",
    translation: "ستایش مخصوص خداوند، پروردگار جهانیان است و درود خدا بر سرور ما محمد.",
    source: "https://shaheedmudassir.com/fa/library/nudba"
  },
  waritha: {
    title: "زیارت وارث",
    audio: "https://mp3.duas.org/mohd_naqvi/waritha.mp3",
    arabic: "السَّلَامُ عَلَيْكَ يَا وَارِثَ آدَمَ صَفْوَةِ اللَّهِ",
    translation: "سلام بر تو ای وارث آدم، برگزیده خدا.",
    source: "https://shaheedmudassir.com/fa/library/warith"
  }
};

section.innerHTML = `
  <h2>دعاها و زیارت‌ها</h2>
  <p>متن آغازین، ترجمه و قرائت صوتی دعاها و زیارت‌ها</p>

  <label for="duaSelect">انتخاب دعا یا زیارت</label>
  <select id="duaSelect">
    <option value="kumayl">دعای کمیل</option>
    <option value="tawassul">دعای توسل</option>
    <option value="nudba">دعای ندبه</option>
    <option value="waritha">زیارت وارث</option>
  </select>

  <h3 id="duaTitle" class="dua-title"></h3>
  <div class="arabic" id="duaArabic" lang="ar" dir="rtl"></div>

  <p class="translation" id="duaTranslation"></p>

  <label>قرائت صوتی</label>
  <audio id="duaAudio" controls preload="none" aria-label="پخش صوت دعا یا زیارت"></audio>

  <p id="duaStatus" class="muted" role="status" aria-live="polite">
    برای شنیدن قرائت، دکمه پخش را بزن.
  </p>

  <p>
    <a id="duaSource" target="_blank" rel="noopener noreferrer">
      مشاهده متن کامل و منبع
    </a>
  </p>

  <small class="muted dua-notes">
    <span>برای پخش صوت به اینترنت نیاز است؛ در صورت در دسترس نبودن صوت، متن کامل را از پیوند منبع مطالعه کن.</span>
    <span>پیوند منبع متن برای مطالعه نسخه کامل ارائه شده است.</span>
    <span>متن نمایش‌داده‌شده در این بخش، آغاز دعا یا زیارت است.</span>
  </small>
`;

const duaSelect = document.getElementById("duaSelect");
const duaAudio = document.getElementById("duaAudio");
const duaArabic = document.getElementById("duaArabic");
const duaTitle = document.getElementById("duaTitle");
const duaStorageKey = "hamrah-madar-selected-dua";
const duaTranslation = document.getElementById("duaTranslation");
const duaSource = document.getElementById("duaSource");
const duaStatus = document.getElementById("duaStatus");

function showDua() {
  const item = duaItems[duaSelect.value];
  if (!item) return;
  localStorage.setItem(duaStorageKey, duaSelect.value);
  duaTitle.textContent = item.title;

  duaAudio.pause();
  duaAudio.src = item.audio;
  duaAudio.load();

  duaArabic.textContent = item.arabic;
  duaTranslation.textContent = item.translation;
  duaSource.href = item.source;
  duaStatus.textContent = "برای شنیدن قرائت، دکمه پخش را بزن.";
}

const savedDua = localStorage.getItem(duaStorageKey);
if (savedDua && duaItems[savedDua]) duaSelect.value = savedDua;

duaSelect.addEventListener("change", showDua);

duaAudio.addEventListener("error", () => {
  duaStatus.textContent = "دریافت صوت ناموفق بود؛ اتصال اینترنت را بررسی کن.";
});

duaAudio.addEventListener("playing", () => {
  duaStatus.textContent = "در حال پخش قرائت...";
});

duaAudio.addEventListener("waiting", () => {
  duaStatus.textContent = "در حال دریافت فایل صوتی...";
});

duaAudio.addEventListener("pause", () => {
  if (!duaAudio.ended && duaAudio.currentTime > 0) {
    duaStatus.textContent = "قرائت متوقف شد.";
  }
});

duaAudio.addEventListener("ended", () => {
  duaStatus.textContent = "قرائت به پایان رسید.";
});

showDua();
