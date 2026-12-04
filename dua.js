// دسترسی امن به ذخیره‌سازی؛ محدودیت مرورگر نباید پخش دعا را از کار بیندازد.
function duaSafeGet(key) {
  try { return window.localStorage.getItem(key); } catch (_) { return null; }
}
function duaSafeSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch (_) { return false; }
}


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
    source: "https://familymag.ir/articles/3781/doa-nodbe"
  },
  ashura: {
    title: "زیارت عاشورا",
    audio: "https://eheyat.com/wp-content/uploads/2023/07/Ali-Fani-Ziyarate-Ashura-320.mp3",
    arabic: "اَلسَّلامُ عَلَیْکَ یا اَباعَبْدِاللهِ، اَلسَّلامُ عَلَیْکَ یَابْنَ رَسُولِ اللهِ",
    translation: "سلام بر تو ای اباعبدالله، سلام بر تو ای فرزند رسول خدا.",
    source: "https://shaheedmudassir.com/fa/library/ashura"
  },
  aminullah: {
    title: "زیارت امین‌الله",
    audio: "https://files.olgoirani.com/Files/Content/1398/5/1029/amin-allah.mp3",
    arabic: "السَّلَامُ عَلَيْكَ يَا أَمِينَ اللَّهِ فِي أَرْضِهِ وَحُجَّتَهُ عَلَى عِبَادِهِ",
    translation: "سلام بر تو، ای امین خدا در زمین او و حجت او بر بندگانش.",
    source: "https://shaheedmudassir.com/fa/library/aminullah"
  },
  alyasin: {
    title: "زیارت آل‌یاسین",
    audio: "https://tehranloh.ir/wp-content/uploads/2024/03/%D8%B2%DB%8C%D8%A7%D8%B1%D8%AA-%D8%A2%D9%84-%DB%8C%D8%B3-%D8%B9%D9%84%DB%8C-%D9%81%D8%A7%D9%86%DB%8C-.mp3",
    arabic: "سَلامٌ عَلَى آلِ يس",
    translation: "سلام بر خاندان یس.",
    source: "https://shaheedmudassir.com/fa/library/alyasin"
  },
  jamiakabira: {
    title: "زیارت جامعه کبیره",
    audio: "https://setare.com/files/1403/12/08/%D8%AF%D8%A7%D9%86%D9%84%D9%88%D8%AF%D8%B2%DB%8C%D8%A7%D8%B1%D8%AA%D8%AC%D8%A7%D9%85%D8%B9%D9%87%DA%A9%D8%A8%DB%8C%D8%B1%D9%87%D8%A8%D8%A7%D8%B5%D8%AF%D8%A7%DB%8C%D8%B9%D9%84%DB%8C%D9%81%D8%A7%D9%86%DB%8C.mp3",
    arabic: "السَّلَامُ عَلَيْكُمْ يَا أَهْلَ بَيْتِ النُّبُوَّةِ وَمَوْضِعَ الرِّسَالَةِ",
    translation: "سلام بر شما ای خاندان نبوت و جایگاه رسالت.",
    source: "https://shaheedmudassir.com/fa/library/jamia"
  },
  ahd: {
    title: "دعای عهد",
    audio: "https://ansarclip.ir/wp-content/uploads/2022/02/Doaye-Ahd.mp3",
    arabic: "اللّٰهُمَّ رَبَّ النُّورِ الْعَظِيمِ وَرَبَّ الْكُرْسِيِّ الرَّفِيعِ وَرَبَّ الْبَحْرِ الْمَسْجُورِ",
    translation: "خدایا، ای پروردگار نور بزرگ، کرسی بلند و دریای سرشار...",
    source: "https://persianquran.com/dua/ahd/"
  },
  faraj: {
    title: "دعای فرج (الهی عظم البلاء)",
    audio: "https://30ib.ir/wp-content/uploads/2023/08/faraj-prayer-audio.mp3",
    complete: true,
    arabic: "إِلَهِي عَظُمَ الْبَلَاءُ وَبَرِحَ الْخَفَاءُ وَانْكَشَفَ الْغِطَاءُ وَانْقَطَعَ الرَّجَاءُ وَضَاقَتِ الْأَرْضُ وَمُنِعَتِ السَّمَاءُ وَأَنْتَ الْمُسْتَعَانُ وَإِلَيْكَ الْمُشْتَكَى وَعَلَيْكَ الْمُعَوَّلُ فِي الشِّدَّةِ وَالرَّخَاءِ.\n\nاللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ أُولِي الْأَمْرِ الَّذِينَ فَرَضْتَ عَلَيْنَا طَاعَتَهُمْ وَعَرَّفْتَنَا بِذَلِكَ مَنْزِلَتَهُمْ فَفَرِّجْ عَنَّا بِحَقِّهِمْ فَرَجًا عَاجِلًا قَرِيبًا كَلَمْحِ الْبَصَرِ أَوْ هُوَ أَقْرَبُ.\n\nيَا مُحَمَّدُ يَا عَلِيُّ يَا عَلِيُّ يَا مُحَمَّدُ اكْفِيَانِي فَإِنَّكُمَا كَافِيَانِ وَانْصُرَانِي فَإِنَّكُمَا نَاصِرَانِ يَا مَوْلَانَا يَا صَاحِبَ الزَّمَانِ الْغَوْثَ الْغَوْثَ الْغَوْثَ أَدْرِكْنِي أَدْرِكْنِي أَدْرِكْنِي السَّاعَةَ السَّاعَةَ السَّاعَةَ الْعَجَلَ الْعَجَلَ الْعَجَلَ يَا أَرْحَمَ الرَّاحِمِينَ بِحَقِّ مُحَمَّدٍ وَآلِهِ الطَّاهِرِينَ",
    translation: "ای خدای من، بلا و گرفتاری بزرگ شده، پوشیدگی آشکار گشته، پرده کنار رفته، امید بریده، زمین تنگ شده و آسمان از رحمت بازداشته است. تویی یاور و پناه؛ شکایت به سوی توست و در سختی و آسایش بر تو تکیه می‌شود.\n\nخدایا، بر محمد و خاندان محمد، صاحبان امر که اطاعتشان را بر ما واجب کردی و مقامشان را به ما شناساندی، درود فرست؛ و به حق آنان، گشایشی فوری و نزدیک، به اندازه چشم برهم‌زدن یا نزدیک‌تر، برای ما فراهم کن.\n\nای محمد، ای علی، مرا کفایت کنید، زیرا شما دو تن کفایت‌کننده‌اید؛ و یاری‌ام کنید، زیرا شما دو تن یاورید. ای مولای ما، ای صاحب زمان، فریادرسی! فریادرسی! فریادرسی! به دادم برس، به دادم برس، به دادم برس؛ همین اکنون، همین اکنون، همین اکنون؛ شتاب، شتاب، شتاب، ای مهربان‌ترین مهربانان، به حق محمد و خاندان پاکش.",
    source: "https://sartitrha.ir/doa/faraj"
  },
  salamati: {
    title: "دعای سلامتی امام زمان",
    complete: true,
    audio: "https://tahlilak.com/wp-content/uploads/2021/12/%D8%AF%D8%B9%D8%A7%DB%8C-%D8%B3%D9%84%D8%A7%D9%85%D8%AA%DB%8C-%D8%A7%D9%85%D8%A7%D9%85-%D8%B2%D9%85%D8%A7%D9%86-%D9%85%D8%AC%D9%84%D9%87-%D8%A7%DB%8C%D9%86%D8%AA%D8%B1%D9%86%D8%AA%DB%8C-%D8%AA%D8%AD%D9%84%DB%8C%D9%84%DA%A9.mp3",
    arabic: "اللّٰهُمَّ كُنْ لِوَلِيِّكَ الْحُجَّةِ بْنِ الْحَسَنِ صَلَوَاتُكَ عَلَيْهِ وَعَلَى آبَائِهِ، فِي هَذِهِ السَّاعَةِ وَفِي كُلِّ سَاعَةٍ، وَلِيًّا وَحَافِظًا وَقَائِدًا وَنَاصِرًا وَدَلِيلًا وَعَيْنًا، حَتَّى تُسْكِنَهُ أَرْضَكَ طَوْعًا وَتُمَتِّعَهُ فِيهَا طَوِيلًا.",
    translation: "خدایا، برای ولیّ خود، حجت بن الحسن، که درودت بر او و پدرانش باد، در این ساعت و هر ساعت سرپرست و نگهبان و پیشوا و یاور و راهنما و دیده‌بان باش، تا او را با خشنودی در زمینت جای دهی و زمانی طولانی بهره‌مندش سازی.",
    source: "https://danoma.ir/blog/دعای-سلامتی-امام-زمان/"
  },
  sahifa7: {
    title: "دعای هفتم صحیفه سجادیه",
    audio: "https://meysammotiee.ir/files/other/doa/Doa7Sahifeh-Arabi.mp3",
    arabic: "يَا مَنْ تُحَلُّ بِهِ عُقَدُ الْمَكَارِهِ، وَيَا مَنْ يَفْثَأُ بِهِ حَدُّ الشَّدَائِدِ، وَيَا مَنْ يُلْتَمَسُ مِنْهُ الْمَخْرَجُ إِلَى رَوْحِ الْفَرَجِ.",
    translation: "ای آن‌که گره دشواری‌ها به دست تو گشوده می‌شود، و تندی سختی‌ها به لطف تو فرو می‌نشیند، و راه رهایی و آسایش از سوی تو جسته می‌شود.",
    source: "https://theshia.org/fa/library/books/sahifa-sajjadiyya/"
  },
  mashlul: {
    title: "دعای مشلول",
    audio: "https://setare.com/files/fa/news/1399/3/12/362379_633.mp3",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ، بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ، يَا حَيُّ لَا إِلَهَ إِلَّا أَنْتَ.",
    translation: "خدایا، تو را به نامت می‌خوانم؛ به نام خداوند بخشنده مهربان، ای صاحب شکوه و بزرگواری، ای زنده و پاینده، ای زنده‌ای که جز تو معبودی نیست.",
    source: "https://setare.com/fa/news/636413/دعای-مشلول/"
  },
  waritha: {
    title: "زیارت وارث",
    audio: "https://mp3.duas.org/mohd_naqvi/waritha.mp3",
    arabic: "اَلسَّلاَمُ عَلَيْكَ يَا وَارِثَ آدَمَ صَفْوَةِ ٱللَّهِ",
    translation: "سلام بر تو ای وارث آدم، برگزیده خدا.",
    source: "https://theshia.org/fa/ziyarat/waritha/"
  }
};

section.innerHTML = `
  <h2>دعاها و زیارت‌ها</h2>
  <p>لحظه‌ای برای نجوا با خدا؛ با هر دعا، دلت را به مهربانی او بسپار.</p>

  <label for="duaSelect">دعایی را که دلت می‌خواهد همراهت باشد انتخاب کن</label>
  <select id="duaSelect">
    <optgroup label="دعاها">
      <option value="kumayl">دعای کمیل</option>
      <option value="tawassul">دعای توسل</option>
      <option value="nudba">دعای ندبه</option>
      <option value="ahd">دعای عهد</option>
      <option value="faraj">دعای فرج (الهی عظم البلاء)</option>
      <option value="salamati">دعای سلامتی امام زمان (اللهم کن لولیک)</option>
      <option value="sahifa7">دعای هفتم صحیفه سجادیه</option>
      <option value="mashlul">دعای مشلول</option>
    </optgroup>
    <optgroup label="زیارت‌ها">
      <option value="waritha">زیارت وارث</option>
      <option value="ashura">زیارت عاشورا</option>
      <option value="aminullah">زیارت امین‌الله</option>
      <option value="alyasin">زیارت آل‌یاسین</option>
      <option value="jamiakabira">زیارت جامعه کبیره</option>
    </optgroup>
  </select>

  <h3 id="duaTitle" class="dua-title"></h3>
  <p class="muted" id="duaExcerptLabel">گزیده آغازین دعا یا زیارت</p>
  <div class="arabic" id="duaArabic" lang="ar" dir="rtl"></div>

  <p class="translation" id="duaTranslation"></p>

  <label id="duaAudioLabel" for="duaAudio">همراهی صوتی دعا</label>
  <audio id="duaAudio" controls preload="none" aria-label="پخش صوت دعا یا زیارت"></audio>
  <button id="retryDuaAudio" type="button" class="calm-start" hidden>تلاش دوباره برای دریافت و پخش صوت</button>

  <p id="duaStatus" class="muted" role="status" aria-live="polite">
    هر وقت دلت خواست، می‌توانی به قرائت گوش بسپاری.
  </p>

  <button id="copyDuaText" type="button" class="calm-start">
    کپی متن عربی و ترجمه
  </button>
  <p>
    <a id="duaSource" target="_blank" rel="noopener noreferrer">
      مطالعه متن کامل دعا یا زیارت
    </a>
  </p>

  <small class="muted dua-notes">
    <span>متن و قرائت اینجا فرصتی برای انس و خلوت با خداست؛ هر زمان که خواستی از آن بهره ببر.</span>
    <span>متن کامل از پیوند منبع در دسترس است؛ وجود ترجمه فارسی در همه منابع یکسان نیست.</span>
    <span>بخش عربی، متن کامل یا گزیده آغازین دعا و زیارت را نمایش می‌دهد.</span>
    <span>فایل‌های صوتی از پیوندهای بیرونی دریافت می‌شوند؛ ممکن است دسترسی آن‌ها به اینترنت و فعال بودن منبع وابسته باشد.</span>
  </small>
`;

const duaSelect = document.getElementById("duaSelect");
const duaAudio = document.getElementById("duaAudio");
const duaArabic = document.getElementById("duaArabic");
const duaTitle = document.getElementById("duaTitle");
const duaStorageKey = "hamrah-madar-selected-dua";
const duaTranslation = document.getElementById("duaTranslation");
const duaExcerptLabel = document.getElementById("duaExcerptLabel");
const duaSource = document.getElementById("duaSource");
const duaAudioLabel = document.getElementById("duaAudioLabel");

// برچسب‌گذاری گزینه‌ها بر اساس وجود نشانی صوت در داده‌های همین دعا
Array.from(duaSelect.options).forEach(option => {
  option.dataset.hasAudio = String(Boolean(duaItems[option.value]?.audio));
});
const duaStatus = document.getElementById("duaStatus");
const retryDuaAudio = document.getElementById("retryDuaAudio");
const copyDuaText = document.getElementById("copyDuaText");


let duaPlaybackRequestId = 0;

// تغییر بخش برنامه، تلاش‌های پخش معلق دعای قبلی را بی‌اعتبار می‌کند.
document.addEventListener("hamrah:sectionchange", () => {
  duaPlaybackRequestId++;
  if (!duaAudio.paused) {
    duaAudio.pause();
    duaStatus.textContent = "با تغییر بخش، قرائت دعا متوقف شد.";
  }
});

function showDua() {
  // هر انتخاب تازه، تلاش‌های پخش قبلی را بی‌اعتبار می‌کند.
  duaPlaybackRequestId++;
  const item = duaItems[duaSelect.value];
  if (!item) return;
  duaSafeSet(duaStorageKey, duaSelect.value);
  duaTitle.textContent = item.title;
  duaExcerptLabel.textContent = item.complete ? "متن کامل دعا" : "گزیده آغازین دعا یا زیارت";

  duaAudio.pause();
  if (item.audio) {
    duaAudio.src = item.audio;
    duaAudio.load();
    duaAudio.hidden = false;
    duaAudioLabel.hidden = false;
    duaAudioLabel.textContent = "همراهی صوتی دعا";
    retryDuaAudio.hidden = true;
  } else {
    duaAudio.pause();
    duaAudio.removeAttribute("src");
    duaAudio.load();
    duaAudio.hidden = true;
    duaAudioLabel.hidden = false;
    duaAudioLabel.textContent = "برای این دعا فایل صوتی متصل نشده است";
    retryDuaAudio.hidden = true;
  }

  duaArabic.textContent = item.arabic;
  duaTranslation.textContent = item.translation;
  duaSource.href = item.source;
  duaStatus.textContent = item.audio
    ? "برای شنیدن قرائت، دکمه پخش را بزن."
    : "برای این مورد هنوز فایل صوتیِ بررسی‌شده به برنامه متصل نشده است؛ متن کامل از پیوند منبع در دسترس است.";
}

const savedDua = duaSafeGet(duaStorageKey);
if (savedDua && duaItems[savedDua]) duaSelect.value = savedDua;

duaSelect.addEventListener("change", showDua);

copyDuaText.addEventListener("click", async () => {
  const item = duaItems[duaSelect.value];
  if (!item) return;
  const text = `${item.title}
${item.complete ? "متن کامل دعا" : "گزیده آغازین دعا یا زیارت؛ نه متن کامل"}
${item.arabic}

${item.translation}`;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      throw new Error("Clipboard API unavailable");
    }
    duaStatus.textContent = "متن عربی و ترجمه کپی شد.";
  } catch (error) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (fallbackError) {
      copied = false;
    }
    helper.remove();
    duaStatus.textContent = copied
      ? "متن عربی و ترجمه کپی شد."
      : "کپی خودکار در این مرورگر در دسترس نیست؛ می‌توانی متن را انتخاب کنی.";
  }
});


retryDuaAudio.addEventListener("click", async () => {
  const selectedId = duaSelect.value;
  const item = duaItems[selectedId];
  if (!item || !item.audio) return;
  const requestId = ++duaPlaybackRequestId;
  retryDuaAudio.hidden = true;
  duaStatus.textContent = "دوباره در حال دریافت فایل صوتی...";
  duaAudio.pause();
  duaAudio.src = item.audio;
  duaAudio.load();
  try {
    await duaAudio.play();
  } catch (error) {
    // تغییر دعا در حین تلاش نباید وضعیت دعای تازه را خراب کند.
    if (requestId !== duaPlaybackRequestId || duaSelect.value !== selectedId || error?.name === "AbortError") return;
    retryDuaAudio.hidden = false;
    duaStatus.textContent = "پخش خودکار انجام نشد؛ پس از آماده‌شدن فایل، دکمه پخش را بزن.";
  }
});

// رویدادهای رسانه فقط وقتی روی رابط اثر می‌گذارند که متعلق به فایل انتخاب‌شده باشند.
function isCurrentDuaAudio() {
  const item = duaItems[duaSelect.value];
  if (!item?.audio || !duaAudio.currentSrc) return false;
  try {
    return duaAudio.currentSrc === new URL(item.audio, document.baseURI).href;
  } catch (_) {
    return duaAudio.currentSrc === item.audio;
  }
}

duaAudio.addEventListener("error", () => {
  if (!isCurrentDuaAudio()) return;
  retryDuaAudio.hidden = false;
  duaStatus.textContent = "دریافت این فایل صوتی موفق نبود؛ می‌توانی دوباره تلاش کنی یا متن دعا را از پیوند منبع بخوانی.";
});
duaAudio.addEventListener("loadstart", () => {
  if (isCurrentDuaAudio()) {
    duaStatus.textContent = "در حال آماده‌سازی پیوند صوتی...";
  }
});

duaAudio.addEventListener("canplay", () => {
  if (!isCurrentDuaAudio()) return;
  retryDuaAudio.hidden = true;
  duaStatus.textContent = "قرائت آماده است؛ هر زمان خواستی پخش کن.";
});

duaAudio.addEventListener("playing", () => {
  if (!isCurrentDuaAudio()) return;
  retryDuaAudio.hidden = true;
  duaStatus.textContent = "در حال پخش قرائت دلنشین دعا...";
});

duaAudio.addEventListener("waiting", () => {
  if (isCurrentDuaAudio()) duaStatus.textContent = "در حال دریافت فایل صوتی...";
});

duaAudio.addEventListener("pause", () => {
  if (isCurrentDuaAudio() && !duaAudio.ended && duaAudio.currentTime > 0) {
    duaStatus.textContent = "هر زمان خواستی، می‌توانی دوباره ادامه بدهی.";
  }
});

duaAudio.addEventListener("ended", () => {
  if (isCurrentDuaAudio()) duaStatus.textContent = "امیدواریم این لحظه، آرامش‌بخش دلت بوده باشد.";
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    duaPlaybackRequestId++;
  }
  if (document.hidden && !duaAudio.paused) {
    duaAudio.pause();
    duaStatus.textContent = "با خروج از برنامه، قرائت متوقف شد؛ هر زمان خواستی می‌توانی دوباره پخش کنی.";
  }
});

// توقف پخش دعا هنگام ترک صفحه، حتی اگر visibilitychange اجرا نشود.
window.addEventListener("pagehide", () => {
  duaPlaybackRequestId++;
  if (!duaAudio.paused) duaAudio.pause();
});

showDua();
