(() => {
  "use strict";

  const translations = {
    "همراه مادر": "Mother's Companion",
    "همراهی آرام در دوران بارداری": "A calm companion through pregnancy",
    "به نام خداوند مهربان": "In the name of the Most Merciful God",
    "لحظه‌ای آرام برای دل مادر": "A peaceful moment for a mother's heart",
    "قرآن": "Quran",
    "دعاها و زیارت‌ها": "Supplications & Ziyarat",
    "دعاها": "Supplications",
    "زیارت‌ها": "Ziyarat",
    "چله": "40-day practice",
    "ماه‌های بارداری": "Pregnancy months",
    "۞ قرآن و سوره‌ها": "۞ Quran and Surahs",
    "انتخاب سوره": "Choose a Surah",
    "انتخاب قاری": "Choose a reciter",
    "آیه قبل": "Previous Ayah",
    "پخش / توقف": "Play / Pause",
    "آیه بعد": "Next Ayah",
    "در حال آماده‌سازی قرآن...": "Preparing the Quran...",
    "متن و قرائت صوتی دعاها و زیارت‌ها": "Supplication and ziyarat text with recitation",
    "متن آغازین، ترجمه و قرائت صوتی دعاها و زیارت‌ها": "Opening text, translation, and audio recitation of supplications and ziyarat",
    "برای پخش صوت به اینترنت نیاز است؛ در صورت در دسترس نبودن صوت، متن کامل را از پیوند منبع مطالعه کن.": "An internet connection is required for audio. If audio is unavailable, read the full text through the source link.",
    "پیوند منبع متن برای مطالعه نسخه کامل ارائه شده است.": "The text-source link opens the complete version for reading.",
    "متن نمایش‌داده‌شده در این بخش، آغاز دعا یا زیارت است.": "The text shown here is the opening of the supplication or ziyarat.",
    "ثبت روزهای انجام چله": "Track completed days",
    "تعداد روزهای انجام‌شده": "Completed days",
    "ثبت یک روز": "Mark one day",
    "شروع دوباره": "Start again",
    "ماه اول": "Month 1",
    "ماه دوم": "Month 2",
    "ماه سوم": "Month 3",
    "ماه چهارم": "Month 4",
    "ماه پنجم": "Month 5",
    "ماه ششم": "Month 6",
    "ماه هفتم": "Month 7",
    "ماه هشتم": "Month 8",
    "ماه نهم": "Month 9",
    "همراه مادر؛ همراهی آرام در مسیر مادر شدن ♡": "Mother's Companion — a gentle path to motherhood ♡",
    "فهرست سوره‌ها": "Surah list",
    "دعاهای کاربردی": "Selected supplications",
    "متن قرآن و قرائت قاریان": "Quran text and recitations",
    "متن و قرائت دعاها": "Supplication text and recitations",
    "فهرست زیارت‌ها": "Ziyarat list",
    "متن و قرائت زیارت‌ها": "Ziyarat text and recitations",
    "دعاهای صوتی": "Audio supplications",
    "فهرست قرائت‌ها": "Recitation library",
    "چله و اعمال عبادی": "40-day practice",
    "ثبت و پیگیری روزها": "Track your days",
    "همراهی در ماه‌های بارداری": "Support through pregnancy",
    "مورد دلخواه را انتخاب کن": "Choose an item",
    "جست‌وجو در فهرست...": "Search the list...",
    "موردی در این فهرست وجود ندارد.": "No items found.",
    "← بازگشت": "← Back",
    "← بازگشت به فهرست": "← Back to list",
    "⌂ خانه": "⌂ Home",
    "❀ دعاها": "❀ Supplications",
    "دریافت آیات سوره...": "Loading surah verses...",
    "قرائت متوقف شد.": "Recitation paused.",
    "ابتدا سوره را بارگذاری کن.": "Load a surah first.",
    "قرائت سوره به پایان رسید.": "Surah recitation completed.",
    "قاری یا آیه انتخاب نشده است.": "No reciter or ayah selected.",
    "لطفاً صبر کن تا سوره بارگذاری شود.": "Please wait for the surah to load.",
    "دریافت سوره ناموفق بود؛ اتصال اینترنت را بررسی کن.": "Could not load the surah. Check your internet connection.",
    "فایل صوتی دریافت نشد؛ قاری دیگری را امتحان کن.": "Audio unavailable. Try another reciter.",
    "پخش صدا انجام نشد. اینترنت یا دسترسی به فایل صوتی را بررسی کن.": "Audio could not be played. Check your internet connection or access to the audio file.",
    "قاری تغییر کرد؛ برای پخش دوباره دکمه پخش را بزن.": "Reciter changed. Press Play to listen.",
    "دریافت صوت ناموفق بود؛ اتصال اینترنت را بررسی کن.": "Could not load audio. Check your internet connection.",
    "برای شنیدن قرائت، دکمه پخش را بزن.": "Press Play to hear the recitation.",
    "قرائت به پایان رسید.": "Recitation completed.",
    "قرائت صوتی": "Audio recitation",
    "مشاهده متن کامل و منبع": "View full text and source",
    "دعای کمیل": "Dua Kumayl",
    "دعای توسل": "Dua Tawassul",
    "دعای ندبه": "Dua Nudba",
    "زیارت وارث": "Ziyarat Warith",
    "سوره حمد": "Surah Al-Fatiha",
    "سوره بقره": "Surah Al-Baqarah",
    "سوره آل‌عمران": "Surah Aal-e-Imran",
    "سوره یوسف": "Surah Yusuf",
    "سوره مریم": "Surah Maryam",
    "سوره انبیاء": "Surah Al-Anbiya",
    "سوره لقمان": "Surah Luqman",
    "سوره یس": "Surah Ya-Sin",
    "سوره فتح": "Surah Al-Fath",
    "سوره حجرات": "Surah Al-Hujurat",
    "سوره الرحمن": "Surah Ar-Rahman",
    "سوره واقعه": "Surah Al-Waqi'ah",
    "سوره جمعه": "Surah Al-Jumu'ah",
    "سوره ملک": "Surah Al-Mulk",
    "سوره انسان": "Surah Al-Insan",
    "سوره انشراح": "Surah Ash-Sharh",
    "سوره تین": "Surah At-Tin",
    "سوره قدر": "Surah Al-Qadr",
    "سوره نصر": "Surah An-Nasr",
    "سوره توحید": "Surah Al-Ikhlas",
    "مشاری بن راشد العفاسی": "Mishary Rashid Alafasy",
    "عبدالرحمن السدیس": "Abdul Rahman Al-Sudais",
    "محمود خلیل الحصری": "Mahmoud Khalil Al-Husary",
    "محمد صدیق المنشاوی": "Mohamed Siddiq Al-Minshawi",
    "در حال پخش قرائت...": "Recitation is playing...",
    "فهرست": "List",
    "دعای عهد": "Dua Ahd",
    "دعای فرج": "Dua Faraj",
    "دعای سلامتی امام زمان": "Prayer for the Well-being of Imam Mahdi",
    "دعای هفتم صحیفه سجادیه": "Supplication 7 from Sahifa Sajjadiya",
    "دعای مشلول": "Dua Mashlul",
    "زیارت عاشورا": "Ziyarat Ashura",
    "زیارت امین‌الله": "Ziyarat Amin Allah",
    "زیارت آل‌یاسین": "Ziyarat Aal Yasin",
    "زیارت جامعه کبیره": "Ziyarat Jami'a Kabira",
    "متن و صوت در حال تکمیل": "Text and audio are being prepared"
  };

  const reverse = Object.fromEntries(
    Object.entries(translations).map(([fa, en]) => [en, fa])
  );
  let language = localStorage.getItem("hamrah-madar-language") || "fa";
  let translating = false;

  function translateValue(value) {
    const dictionary = language === "en" ? translations : reverse;
    if (dictionary[value]) return dictionary[value];
    if (language === "en") {
      let match = value.match(/^در حال پخش آیه\s*(\d+)\.\.\.$/);
      if (match) return "Playing ayah " + match[1] + "...";
      match = value.match(/^سوره بارگذاری شد؛\s*(\d+)\s*آیه$/);
      if (match) return "Surah loaded; " + match[1] + " verses";
      match = value.match(/^قرائت (.+) آماده پخش است\.$/);
      if (match) return "Recitation " + (translations[match[1]] || match[1]) + " is ready to play.";
    } else {
      let match = value.match(/^Playing ayah\s*(\d+)\.\.\.$/);
      if (match) return "در حال پخش آیه " + match[1] + "...";
      match = value.match(/^Surah loaded;\s*(\d+)\s*verses$/);
      if (match) return "سوره بارگذاری شد؛ " + match[1] + " آیه";
      match = value.match(/^Recitation (.+) is ready to play\.$/);
      if (match) return "قرائت " + (reverse[match[1]] || match[1]) + " آماده پخش است.";
    }
    return null;
  }

  function translateTextNode(node) {
    const original = node.nodeValue;
    const trimmed = original.trim();
    if (!trimmed) return;
    const translated = translateValue(trimmed);
    if (translated) {
      const leading = original.match(/^\s*/)?.[0] || "";
      const trailing = original.match(/\s*$/)?.[0] || "";
      node.nodeValue = leading + translated + trailing;
    }
  }

  function translateElement(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);

    root.querySelectorAll?.("option").forEach(option => {
      translateTextNode(option.firstChild || document.createTextNode(""));
    });

    root.querySelectorAll?.("[placeholder]").forEach(element => {
      const dictionary = language === "en" ? translations : reverse;
      if (dictionary[element.placeholder]) {
        element.placeholder = dictionary[element.placeholder];
      }
    });
  }

  function applyLanguage() {
    translating = true;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "en" ? "ltr" : "rtl";
    document.body.classList.toggle("english-ui", language === "en");
    translateElement(document.body);
    const toggle = document.getElementById("languageToggle");
    if (toggle) toggle.textContent = language === "en" ? "فارسی" : "English";
    translating = false;
  }

  function installToggle() {
    if (document.getElementById("languageToggle")) return;
    const button = document.createElement("button");
    button.id = "languageToggle";
    button.type = "button";
    button.className = "language-toggle";
    button.addEventListener("click", () => {
      language = language === "fa" ? "en" : "fa";
      localStorage.setItem("hamrah-madar-language", language);
      applyLanguage();
    });
    const hero = document.querySelector(".hero");
    (hero || document.body).appendChild(button);
    applyLanguage();
  }

  const observer = new MutationObserver(records => {
    if (translating || language !== "en") return;
    translating = true;
    records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) translateElement(node);
      });
    });
    translating = false;
  });

  document.addEventListener("DOMContentLoaded", () => {
    installToggle();
    observer.observe(document.body, { childList: true, subtree: true });
  });
  if (document.readyState !== "loading") {
    installToggle();
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
