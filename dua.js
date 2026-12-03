
const section = document.getElementById("duas");

const duaItems = {
  kumayl: {
    title: "دعای کمیل",
    audio: "https://mp3.duas.org/mohd_naqvi/kumayl_new.mp3",
    arabic: "اللّٰهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ",
    translation: "خدایا، از تو درخواست می‌کنم به رحمتت که همه چیز را فراگرفته است.",
    source: "https://fa.wikisource.org/wiki/برگه:کتاب_مفاتیح_الجنان.pdf/۶۲"
  },
  tawassul: {
    title: "دعای توسل",
    audio: "https://mp3.duas.org/mohd_naqvi/tawwasul.mp3",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ وَأَتَوَجَّهُ إِلَيْكَ بِنَبِيِّكَ نَبِيِّ الرَّحْمَةِ",
    translation: "خدایا، از تو درخواست می‌کنم و به‌سوی تو روی می‌آورم به‌وسیله پیامبرت، پیامبر رحمت.",
    source: "https://persianquran.com/dua/mafatih/46/"
  },
  nudba: {
    title: "دعای ندبه",
    audio: "https://mp3.duas.org/mohd_naqvi/nudba.mp3",
    arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ",
    translation: "ستایش مخصوص خداوند، پروردگار جهانیان است و درود خدا بر سرور ما محمد.",
    source: "https://najaf.click/fa/mafatih/mf_3dff82a8d42707ccb5f2"
  },
  waritha: {
    title: "زیارت وارث",
    audio: "https://mp3.duas.org/mohd_naqvi/waritha.mp3",
    arabic: "السَّلَامُ عَلَيْكَ يَا وَارِثَ آدَمَ صَفْوَةِ اللَّهِ",
    translation: "سلام بر تو ای وارث آدم، برگزیده خدا.",
    source: "https://theshia.org/fa/ziyarat/waritha/"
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

  <div class="arabic" id="duaArabic"></div>

  <p class="translation" id="duaTranslation"></p>

  <label>قرائت صوتی</label>
  <audio id="duaAudio" controls preload="none"></audio>

  <p id="duaStatus" class="muted">
    برای شنیدن قرائت، دکمه پخش را بزن.
  </p>

  <p>
    <a id="duaSource" target="_blank" rel="noopener">
      مشاهده متن کامل و منبع
    </a>
  </p>

  <small class="muted">
    منبع صوت: آرشیو Duas.org؛ قرائت سید محمد نقوی.\n    پیوند منبع متن برای مطالعه نسخه کامل ارائه شده است.
    متن نمایش‌داده‌شده در این بخش، آغاز دعا یا زیارت است.
  </small>
`;

const duaSelect = document.getElementById("duaSelect");
const duaAudio = document.getElementById("duaAudio");
const duaArabic = document.getElementById("duaArabic");
const duaTranslation = document.getElementById("duaTranslation");
const duaSource = document.getElementById("duaSource");
const duaStatus = document.getElementById("duaStatus");

function showDua() {
  const item = duaItems[duaSelect.value];

  duaAudio.pause();
  duaAudio.src = item.audio;
  duaAudio.load();

  duaArabic.textContent = item.arabic;
  duaTranslation.textContent = item.translation;
  duaSource.href = item.source;
  duaStatus.textContent = "قرائت " + item.title + " آماده پخش است.";
}

duaSelect.addEventListener("change", showDua);

duaAudio.addEventListener("error", () => {
  duaStatus.textContent = "دریافت صوت ناموفق بود؛ اتصال اینترنت را بررسی کن.";
});

duaAudio.addEventListener("playing", () => {
  duaStatus.textContent = "در حال پخش قرائت...";
});

duaAudio.addEventListener("ended", () => {
  duaStatus.textContent = "قرائت به پایان رسید.";
});

showDua();
