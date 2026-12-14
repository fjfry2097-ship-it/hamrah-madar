
(() => {
  "use strict";

// دسترسی امن به ذخیره‌سازی؛ در حالت خصوصی/محدود برنامه متوقف نمی‌شود.
function librarySafeGet(key) {
  try { return window.localStorage.getItem(key); } catch (_) { return null; }
}
function librarySafeSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch (_) { return false; }
}
function librarySafeRemove(key) {
  try { window.localStorage.removeItem(key); return true; } catch (_) { return false; }
}

// فقط تاریخ میلادی واقعی پذیرفته می‌شود؛ تاریخ نامعتبر نباید به ماه بعد سرریز کند.
function isValidDiaryDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function readMonthNotes() {
  try {
    const raw = librarySafeGet("hamrah-madar-month-notes");
    const value = raw ? JSON.parse(raw) : {};
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch (_) {
    return {};
  }
}



  const main = document.querySelector("main");
  const quran = document.getElementById("quran");
  const duas = document.getElementById("duas");
  const cheleh = document.getElementById("cheleh");
  const months = document.getElementById("months");
  const motherDiary = document.getElementById("motherDiary");
  const calm = document.createElement("section");
  const pregnancyQuran = document.createElement("section");
  const noorShield = document.createElement("section");
  const birthPrep = document.createElement("section");
  birthPrep.id = "birthPrep";
  birthPrep.className = "library-screen section library-hidden";
  noorShield.id = "noorShield";
  noorShield.className = "library-screen section library-hidden";
  const heartNotes = document.createElement("section");
  const motherWhispers = document.createElement("section");
  const motherPrayer = document.createElement("section");
  motherPrayer.id = "motherPrayer";
  motherPrayer.className = "library-screen section library-hidden";
  motherWhispers.id = "motherWhispers";
  motherWhispers.className = "library-screen section library-hidden";
  heartNotes.id = "heartNotes";
  heartNotes.className = "library-screen section library-hidden";
  pregnancyQuran.id = "pregnancyQuran";
  pregnancyQuran.className = "library-screen section library-hidden";
  calm.id = "calmMoment";
  calm.className = "library-screen section library-hidden";

  const surahSelect = document.getElementById("surahSelect");
  const duaSelect = document.getElementById("duaSelect");

  if (!main || !quran || !duas) return;
  main.appendChild(calm);
  main.appendChild(pregnancyQuran);
  main.appendChild(noorShield);
  main.appendChild(heartNotes);
  main.appendChild(motherWhispers);
  main.appendChild(motherPrayer);
  main.appendChild(birthPrep);

  // فهرست سوره‌ها
  const surahs = [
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

  // هماهنگ‌سازی انتخاب‌گر قرآن با فهرست کامل ۱۱۴ سوره
  if (surahSelect) {
    const selected = surahSelect.value || "19";
    surahSelect.replaceChildren(...surahs.map(([id, title]) => {
      const option = document.createElement("option");
      option.value = id;
      option.textContent = title;
      return option;
    }));
    surahSelect.value = surahs.some(([id]) => id === selected) ? selected : "19";
  }

  // فهرست یکپارچه دعاها و زیارت‌های مورد تأیید پروژه
  // فقط مواردی که متن/پخش‌کننده فعلی دارند قابل انتخاب هستند.
  const duaCatalog = {
    duas: [
      { id: "kumayl", title: "دعای کمیل" },
      { id: "tawassul", title: "دعای توسل" },
      { id: "nudba", title: "دعای ندبه" },
      { id: "ahd", title: "دعای عهد" },
      { id: "faraj", title: "دعای فرج" },
      { id: "salamati", title: "دعای سلامتی امام زمان" },
      { id: "sahifa7", title: "دعای هفتم صحیفه سجادیه" },
      { id: "mashlul", title: "دعای مشلول" },
      { id: "samat", title: "دعای سمات" },
      { id: "hadithKasa", title: "حدیث کسا" },
    ],
    ziyarat: [
      { id: "ashura", title: "زیارت عاشورا" },
      { id: "waritha", title: "زیارت وارث" },
      { id: "aminullah", title: "زیارت امین‌الله" },
      { id: "alyasin", title: "زیارت آل‌یاسین" },
      { id: "jamiakabira", title: "زیارت جامعه کبیره" }
    ]
  };

  const categoryTitles = {
    quran: "فهرست سوره‌ها",
    duas: "دعاهای کاربردی",
    ziyarat: "فهرست زیارت‌ها",
    audio: "دعاها و زیارت‌های صوتی"
  };

  // ظاهر برنامه
  const style = document.createElement("style");

  style.textContent = `
    body {
      padding-bottom: 75px;
    }

    .main-nav {
      display: none !important;
    }

    /* نوار پایین کتابخانه تنها ناوبری اصلی است؛ نوار قدیمی HTML پنهان می‌ماند. */
    .bottom-nav {
      display: none !important;
    }

    .library-hidden {
      display: none !important;
    }

    .library-screen {
      background: #fbfaf6;
      min-height: 65vh;
      padding: 15px 0;
    }

    .library-heading {
      text-align: center;
      color: #315342;
      margin: 12px 0 22px;
    }

    .library-heading h2 {
      font-size: 20px;
      margin: 6px;
    }

    .library-heading p {
      color: #758078;
      font-size: 13px;
    }

    .library-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    .library-card {
      background: white;
      border: 1px solid #e4e9e4;
      border-radius: 17px;
      min-height: 125px;
      padding: 17px 10px;
      color: #315342;
      font-family: inherit;
      cursor: pointer;
      text-align: center;
      box-shadow: 0 2px 6px #00000009;
    }

    .library-card .symbol {
      display: block;
      font-size: 30px;
      margin-bottom: 8px;
      color: #557b68;
    }

    .library-card strong {
      display: block;
      font-size: 14px;
    }

    .library-card small {
      display: block;
      color: #758078;
      font-size: 11px;
      margin-top: 7px;
    }

    .library-list {
      display: grid;
      gap: 9px;
    }

    .library-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: white;
      border: 1px solid #e4e9e4;
      border-radius: 13px;
      padding: 14px;
      color: #29352f;
      font-family: inherit;
      text-align: right;
      cursor: pointer;
      width: 100%;
    }

    .library-item.unavailable {
      opacity: .72;
      cursor: not-allowed;
      background: #f7f8f5;
    }

    .library-item .item-state {
      display: block;
      color: #8a806d;
      font-size: 11px;
      margin-top: 4px;
      font-weight: 400;
    }

    .library-number {
      color: #557b68;
      font-size: 12px;
      min-width: 25px;
    }

    .library-arrow {
      color: #557b68;
      font-size: 20px;
    }

    .library-back {
      border: 0;
      background: #edf4ef;
      color: #315342;
      border-radius: 20px;
      padding: 9px 16px;
      font-family: inherit;
      margin-bottom: 15px;
      cursor: pointer;
    }

    .library-search {
      width: 100%;
      padding: 12px;
      border: 1px solid #e4e9e4;
      border-radius: 12px;
      font-family: inherit;
      margin-bottom: 13px;
      background: white;
      box-sizing: border-box;
    }

    .library-bottom {
      position: fixed;
      bottom: 0;
      right: 0;
      left: 0;
      z-index: 100;
      background: white;
      border-top: 1px solid #e4e9e4;
      display: flex;
      justify-content: space-around;
      padding: 10px 5px;
      padding-bottom: calc(10px + env(safe-area-inset-bottom));
    }

    .library-bottom button {
      border: 0;
      background: #edf4ef;
      color: #315342;
      border-radius: 22px;
      padding: 8px 4px;
      font-family: inherit;
      font-size: 11px;
      flex: 1;
      min-width: 0;
      cursor: pointer;
    }

    .library-bottom button span { display: block; font-size: 17px; line-height: 1.2; margin-bottom: 2px; }

    .library-bottom button[aria-current="page"] {
      background: #315342;
      color: #fff;
      box-shadow: 0 2px 8px #31534230;
    }

    .library-bottom button:focus-visible {
      outline: 3px solid #d5a6ae;
      outline-offset: 3px;
    }

    .library-item:active,
    .library-card:active {
      background: #edf4ef;
    }

    #libraryItems {
      margin-bottom: 20px;
    }

    /* هویت بصری یکپارچه برای صفحه‌های معنوی و مادرانه */
    .library-screen {
      color: #405348;
      border: 1px solid #eee8e2;
      border-radius: 22px;
      padding: 18px;
      background:
        radial-gradient(circle at 8% 4%, #fff0f2 0, transparent 30%),
        linear-gradient(160deg, #fffdfa 0%, #fbfaf6 58%, #f7f4ed 100%);
      box-shadow: 0 8px 26px #6b58420b;
    }

    .library-screen .library-heading {
      padding: 14px 10px 16px;
      border-bottom: 1px solid #eee8e2;
    }

    .library-screen .library-heading h2 {
      color: #76566a;
      letter-spacing: -.2px;
    }

    .library-screen .library-heading p {
      max-width: 520px;
      margin: 8px auto 0;
      line-height: 2;
      color: #81766f;
    }

    .library-screen .library-back {
      background: #f5e9e9;
      color: #76566a;
      border: 1px solid #eddddd;
      transition: background .2s ease, transform .2s ease;
    }

    .library-screen .library-back:hover {
      background: #efdddd;
    }

    .library-screen .library-card,
    .library-screen .library-item {
      border-color: #eee5e2;
      box-shadow: 0 4px 14px #745d4b0a;
      transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease;
    }

    .library-screen .library-card:hover,
    .library-screen .library-item:hover {
      transform: translateY(-2px);
      border-color: #e4cfd2;
      box-shadow: 0 7px 18px #745d4b12;
    }

    .library-screen button:focus-visible,
    .library-screen a:focus-visible,
    .library-screen textarea:focus-visible,
    .library-screen input:focus-visible {
      outline: 2px solid #bd91a0;
      outline-offset: 3px;
    }

    .library-screen textarea,
    .library-screen input {
      box-sizing: border-box;
      max-width: 100%;
      border: 1px solid #e8dedb;
      border-radius: 13px;
      background: #fff;
      color: #405348;
      padding: 12px;
      font: inherit;
      line-height: 1.9;
    }

    .library-screen textarea {
      width: 100%;
      resize: vertical;
    }

    .library-screen .month-disclaimer {
      color: #847970;
      background: #f7f1ed;
      border-radius: 14px;
      padding: 12px 14px;
      font-size: 12px;
      line-height: 2;
    }

    .mother-prayer-card {
      background: #fffefa;
      border: 1px solid #eee4df;
      border-radius: 19px;
      padding: 18px;
      box-shadow: 0 5px 16px #745d4b0a;
    }

    .mother-prayer-arabic {
      color: #385b49;
      line-height: 2.25;
      padding: 12px 8px;
      background: #f8f6ef;
      border-radius: 14px;
    }

    .mother-prayer-meaning {
      line-height: 2.1;
      color: #665e57;
    }

    .mother-prayer-copy {
      border: 1px solid #e8dedb;
      transition: background .2s ease;
    }

    .mother-prayer-copy:hover {
      background: #e5eee7;
    }

    .motherWhispers-message,
    .mother-whisper-card {
      border-radius: 18px;
    }

    body.english-ui .library-screen {
      direction: ltr;
      text-align: left;
    }

    body.english-ui .library-screen .library-heading,
    body.english-ui .mother-prayer-arabic {
      text-align: center;
    }

    @media (max-width: 420px) {
      .library-screen {
        padding: 14px;
        border-radius: 18px;
      }
      .mother-prayer-card {
        padding: 14px;
      }
    }

    .calm-heading { text-align: center; padding: 18px 8px 8px; color: #315342; }
    .calm-heading h2 { font-size: 20px; margin: 8px 0; }
    .calm-heading p, .calm-note { color: #758078; font-size: 13px; line-height: 1.9; text-align: center; }
    .calm-moon { display: inline-grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: #edf4ef; font-size: 30px; }
    .calm-breath-wrap { display: grid; place-items: center; padding: 22px 0; }
    .calm-breath { width: 150px; height: 150px; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle, #fff 20%, #e8f1e9 72%); border: 1px solid #d5e4d8; box-shadow: 0 0 0 12px #edf4ef; color: #315342; font-size: 17px; transition: transform 4s ease-in-out, box-shadow 4s ease-in-out; }
    .calm-breath.breathing-active { animation: calmBreathCycle 8s ease-in-out infinite; }
    @keyframes calmBreathCycle { 0%, 100% { transform: scale(.88); box-shadow: 0 0 0 9px #edf4ef; } 50% { transform: scale(1.12); box-shadow: 0 0 0 17px #e4efe6; } }
    .calm-guidance { min-height: 48px; text-align: center; color: #53665a; line-height: 1.9; }
    .calm-start { display: block; margin: 14px auto 22px; border: 0; border-radius: 22px; padding: 11px 22px; background: #557b68; color: white; font: inherit; cursor: pointer; }
    .calm-dhikr { text-align: center; background: #f3f6f0; border-radius: 16px; padding: 17px 10px; color: #315342; }
    .calm-dhikr span, .calm-dhikr p { display: block; color: #758078; font-size: 12px; }
    .calm-dhikr strong { display: block; font-size: 22px; margin: 10px 0; }
    .calm-note { margin-top: 16px; }
    .mother-prayer-list { display: grid; gap: 13px; }
    .mother-prayer-card { background: #fff; border: 1px solid #eadfe4; border-radius: 16px; padding: 16px; box-shadow: 0 2px 8px #00000008; }
    .mother-prayer-card h3 { margin: 0 0 6px; color: #76566a; font-size: 16px; }
    .mother-prayer-reference { display: block; color: #8a806d; font-size: 12px; margin-bottom: 12px; }
    .mother-prayer-arabic { color: #354c40; font-family: serif; font-size: 21px; line-height: 2.1; text-align: center; margin: 12px 0; }
    .mother-prayer-meaning { color: #526158; font-size: 14px; line-height: 2; }
    .mother-prayer-card a { color: #557b68; font-size: 13px; }
    .mother-prayer-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 12px; }
    .mother-prayer-copy { border: 0; border-radius: 10px; padding: 8px 12px; background: #edf4ef; color: #355b45; font: inherit; font-size: 12px; cursor: pointer; }
    .mother-prayer-copy-status { color: #718075; font-size: 11px; line-height: 1.8; }
    .month-disclaimer { margin: 18px 4px; padding: 12px; border-radius: 12px; background: #f3f6f0; color: #68756d; font-size: 12px; line-height: 1.9; }
    #monthNote { display: block; width: 100%; box-sizing: border-box; margin: 12px 0; padding: 12px; border: 1px solid #dce7df; border-radius: 12px; background: #fff; color: #29352f; font: inherit; line-height: 1.9; resize: vertical; }
    @media (prefers-reduced-motion: reduce) { .calm-breath, .calm-breath.breathing-active { animation: none; transition: none; } }

  `;

  // پوسته سبز زمردی و کارت‌های روشن هماهنگ با طرح تأییدشده همراه مادر
  style.textContent += `
    .library-screen {
      color: #294d37;
      border: 1px solid #d6e8d9;
      border-radius: 26px;
      background:
        radial-gradient(circle at 8% 4%, #f8e6e9 0, transparent 26%),
        radial-gradient(circle at 95% 95%, #e1f1e4 0, transparent 32%),
        linear-gradient(160deg, #fbfff9 0%, #f3faf2 58%, #eaf5eb 100%);
      box-shadow: 0 10px 28px #285c3d12;
    }
    .library-screen .library-heading { border-color: #dcebdd; }
    .library-screen .library-heading h2 { color: #245c40; font-size: 23px; }
    .library-screen .library-heading p { color: #55725f; font-size: 14px; }
    .library-screen .library-card,
    .library-screen .library-item {
      border: 1px solid #d6e8d9;
      border-radius: 22px;
      background: linear-gradient(145deg, #fffef7, #f3faef);
      color: #294f38;
      box-shadow: 0 6px 18px #285c3d12;
      min-height: 138px;
      padding: 18px 12px;
    }
    .library-screen .library-card .symbol { color: #43845c; font-size: 34px; }
    .library-screen .library-card strong { font-size: 16px; }
    .library-screen .library-card small { color: #5f7966; font-size: 13px; }
    .library-screen .library-item { min-height: 64px; }
    .library-screen .library-back,
    .library-screen .mother-prayer-copy {
      background: #e4f2e6;
      color: #245c40;
      border: 1px solid #cfe3d2;
      font-size: 14px;
    }
    .library-bottom {
      background: #fbfffcf5;
      border-top: 1px solid #d5e7d8;
      box-shadow: 0 -7px 22px #285c3d12;
      backdrop-filter: blur(12px);
    }
    .library-bottom button { font-size: 14px; min-height: 48px; }
    .library-bottom button[aria-current="page"] {
      background: linear-gradient(135deg, #397b55, #245b3d);
      color: #fff;
    }
    .library-screen input,
    .library-screen textarea {
      border-color: #cfe2d3;
      background: #fbfffb;
      font-size: 16px;
    }
    @media (max-width: 420px) {
      .library-screen { padding: 16px; border-radius: 22px; }
      .library-screen .library-card { min-height: 128px; }
      .library-screen .library-card strong { font-size: 15px; }
    }
  `;

  document.head.appendChild(style);

  // ساخت صفحه‌ها
  const home = document.createElement("section");
  home.id = "libraryHome";
  home.className = "library-screen section";

  const list = document.createElement("section");
  list.id = "libraryList";
  list.className = "library-screen section library-hidden";

  main.prepend(list);
  main.prepend(home);

  // نوار پایین
  const bottom = document.createElement("nav");
  bottom.className = "library-bottom";
  bottom.setAttribute("aria-label", "ناوبری اصلی همراه مادر");

  bottom.innerHTML = `
    <button type="button" id="libraryHomeBtn" aria-label="رفتن به خانه"><span aria-hidden="true">⌂</span> خانه</button>
    <button type="button" id="libraryQuranBtn" aria-label="رفتن به فهرست قرآن"><span aria-hidden="true">۞</span> قرآن</button>
    <button type="button" id="libraryDuaBtn" aria-label="رفتن به فهرست دعاها"><span aria-hidden="true">❀</span> دعاها</button>
    <button type="button" id="libraryMonthsBtn" aria-label="تقویم بارداری"><span aria-hidden="true">♡</span> تقویم</button>
    <button type="button" id="libraryDiaryBtn" aria-label="دفترچه مادرانه"><span aria-hidden="true">✎</span> دفترچه</button>
  `;

  document.body.appendChild(bottom);

  let currentCategory = "quran";
  let currentItems = [];
  let currentSearchQuery = "";
  let stopCalmSession = null;

  // مخفی کردن صفحه‌های دیگر
  function hideAll() {
    if (stopCalmSession) stopCalmSession();

    // درخواست‌های پخش معلق را پیش از توقف صوت بی‌اعتبار کن.
    document.dispatchEvent(new Event("hamrah:sectionchange"));

    // هنگام جابه‌جایی بین بخش‌ها، صوت پنهان در پس‌زمینه ادامه پیدا نکند.
    const quranAudio = document.getElementById("quranAudio");
    const duaAudio = document.getElementById("duaAudio");
    if (quranAudio && !quranAudio.paused) quranAudio.pause();
    if (duaAudio && !duaAudio.paused) duaAudio.pause();

    [home, list, quran, duas, cheleh, months, motherDiary, calm, pregnancyQuran, heartNotes, motherWhispers, motherPrayer, noorShield, birthPrep].forEach(section => {
      if (section) {
        section.classList.add("library-hidden");
      }
    });
  }

  // صفحه اصلی دسته‌بندی
  function setBottomActive(activeId) {
    ["libraryHomeBtn", "libraryQuranBtn", "libraryDuaBtn", "libraryMonthsBtn", "libraryDiaryBtn"].forEach(id => {
      const button = document.getElementById(id);
      if (!button) return;
      if (id === activeId) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }

  function showHome() {
    hideAll();
    setBottomActive("libraryHomeBtn");
    home.classList.remove("library-hidden");
    renderHome();
    const heading = home.querySelector("h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }

  function renderHome() {
    home.innerHTML = `
      <div class="library-heading">
        <h2>همراه مادر ♡</h2>
        <p>همراهی آرام در دوران بارداری</p>
      </div>

      <div class="library-grid">

        <button class="library-card" data-category="calm">
          <span class="symbol">☾</span>
          <strong>لحظه آرامش</strong>
          <small>تنفس آرام، ذکر و پیوند مادر و فرزند</small>
        </button>

        <button class="library-card" data-category="noorShield">
          <span class="symbol">✧</span>
          <strong>آیات آرامش و پناه‌جویی</strong>
          <small>آیت‌الکرسی، اخلاص، فلق و ناس</small>
        </button>

        <button class="library-card" data-category="quran">
          <span class="symbol">۞</span>
          <strong>فهرست سوره‌ها</strong>
          <small>متن قرآن و قرائت قاریان</small>
        </button>

        <button class="library-card" data-category="duas">
          <span class="symbol">❀</span>
          <strong>دعاهای کاربردی</strong>
          <small>متن دعاها و صوت موارد دارای پیوند</small>
        </button>

        <button class="library-card" data-category="ziyarat">
          <span class="symbol">🌿</span>
          <strong>زیارت‌ها</strong>
          <small>متن و قرائت زیارت‌ها</small>
        </button>

        <button class="library-card" data-category="audio">
          <span class="symbol">♫</span>
          <strong>دعاهای صوتی</strong>
          <small>موارد دارای نشانی صوتی بیرونی؛ پخش و مجوز هنوز نیازمند بررسی‌اند</small>
        </button>

        <button class="library-card" data-category="cheleh">
          <span class="symbol">۴۰</span>
          <strong>چله و اعمال عبادی</strong>
          <small>ثبت و پیگیری روزها</small>
        </button>

        <button class="library-card" data-category="heartNotes">
          <span class="symbol">♡</span>
          <strong>خلوت دل با خدا</strong>
          <small>حرف‌های دلت را بنویس؛ بی‌قضاوت و بی‌عجله</small>
        </button>

        <button class="library-card" data-category="motherWhispers">
          <span class="symbol">♡</span>
          <strong>نجواهای مادرانه</strong>
          <small>چند جمله عاشقانه برای لحظه‌های کنار فرزندت</small>
        </button>

        <button class="library-card" data-category="motherPrayer">
          <span class="symbol">🤲</span>
          <strong>دعای مادر برای فرزند</strong>
          <small>آیات قرآنی برای نجوا و آرامش دل</small>
        </button>

        <button class="library-card" data-category="pregnancyQuran">
          <span class="symbol">۞</span>
          <strong>سوره‌های پیشنهادی بارداری</strong>
          <small>پیشنهادهای معنوی به تفکیک ماه‌های بارداری</small>
        </button>

        <button class="library-card" data-category="months">
          <span class="symbol">♡</span>
          <strong>ماه‌های بارداری</strong>
          <small>همراهی در ماه‌های بارداری</small>
        </button>

        <button class="library-card" data-category="birthPrep">
          <span class="symbol">✿</span>
          <strong>آمادگی برای زایمان</strong>
          <small>چک‌لیست آرام، خواسته‌ها و برنامه روز تولد</small>
        </button>

      </div>
    `;

    home.querySelectorAll("[data-category]").forEach(button => {
      button.addEventListener("click", () => {
        openCategory(button.dataset.category);
      });
    });
  }

  // خواندن فهرست دعاها از فایل dua.js
  function getDuaItems(category) {
    const availableOptions = duaSelect ? Array.from(duaSelect.options) : [];
    const availableIds = new Set(availableOptions.map(option => option.value));

    if (category === "audio") {
      return availableOptions
        .filter(option => option.dataset.hasAudio === "true")
        .map(option => ({
          id: option.value,
          title: option.textContent.trim(),
          type: "dua",
          available: true,
          stateText: "پیوند صوتی بیرونی؛ پخش و مجوز بررسی‌نشده"
        }));
    }

    const catalog = duaCatalog[category] || [];
    return catalog.map(item => {
      const option = availableOptions.find(entry => entry.value === item.id);
      const hasAudioLink = option?.dataset.hasAudio === "true";
      const markedComplete = option?.dataset.hasCompleteText === "true";
      const textState = markedComplete
        ? "متن کامل و ترجمه فارسی ثبت‌شده؛ مقابله نهایی با نسخه مرجع انجام نشده"
        : "گزیده متن؛ نیازمند تکمیل و تطبیق منبع";
      return {
        ...item,
        type: "dua",
        available: availableIds.has(item.id),
        stateText: hasAudioLink
          ? `${textState}؛ پیوند صوتی بیرونی و بررسی‌نشده`
          : `${textState}؛ بدون فایل صوتی بررسی‌شده`
      };
    });
  }

  // خلاصه رشد جنین بر پایه راهنمای NHS Inform؛ بازه ماه‌ها تقریبی است.
  const pregnancyMonthGuide = [
    ["ماه اول", "هفته‌های ۱ تا ۴", "آغاز بارداری و آماده‌شدن بدن برای تغییرات تازه. رشد اولیه از همین هفته‌ها شروع می‌شود."],
    ["ماه دوم", "هفته‌های ۵ تا ۸", "ساختارهای اولیه مغز، قلب و اندام‌ها در حال شکل‌گیری‌اند؛ رشد در این مرحله سریع است."],
    ["ماه سوم", "هفته‌های ۹ تا ۱۳", "چهره، دست‌ها و پاها شکل مشخص‌تری می‌گیرند و اندام‌های بدن به رشد و تکامل ادامه می‌دهند."],
    ["ماه چهارم", "هفته‌های ۱۴ تا ۱۷", "بدن جنین رشد می‌کند و حرکت‌ها بیشتر می‌شوند؛ ممکن است هنوز حرکت‌ها را احساس نکنی."],
    ["ماه پنجم", "هفته‌های ۱۸ تا ۲۲", "بسیاری از مادران در این بازه حرکت‌های جنین را واضح‌تر حس می‌کنند؛ زمان احساس حرکت برای همه یکسان نیست."],
    ["ماه ششم", "هفته‌های ۲۳ تا ۲۷", "رشد و وزن‌گیری ادامه دارد و صداهای اطراف برای جنین قابل‌درک‌تر می‌شوند."],
    ["ماه هفتم", "هفته‌های ۲۸ تا ۳۱", "سه‌ماهه پایانی آغاز می‌شود؛ مغز و حواس رشد می‌کنند و جنین به تمرین حرکت‌های تنفسی می‌پردازد."],
    ["ماه هشتم", "هفته‌های ۳۲ تا ۳۵", "جنین به رشد و وزن‌گیری ادامه می‌دهد و بدنش برای زندگی بیرون از رحم آماده‌تر می‌شود."],
    ["ماه نهم", "هفته‌های ۳۶ تا ۴۰", "جنین به آمادگی تولد نزدیک می‌شود؛ الگوی حرکت روزانه را بشناس و کاهش یا تغییر محسوس حرکت را فوری با مامایی/پزشک در میان بگذار."]
  ];

  // دفتر همراهی ماه‌به‌ماه؛ یادداشت‌های شخصی و غیرپزشکی مادر
  const monthEntries = [
    ["ماه اول", "شروع یک مسیر تازه؛ به خودت فرصت بده با تغییرات و احساسات این روزها آرام‌آرام همراه شوی.", "امروز چه احساسی دارم؟ دوست دارم چه چیزی را با فرزندم در میان بگذارم؟"],
    ["ماه دوم", "روزها ممکن است متفاوت باشند. استراحت، مهربانی با خود و کمک‌گرفتن از اطرافیان ارزشمند است.", "چه چیزی امروز کمی آرامشم را بیشتر می‌کند؟"],
    ["ماه سوم", "می‌توانی لحظه‌های کوچک این مسیر را ثبت کنی؛ حتی یک جمله یا یک دعای کوتاه.", "یک خاطره یا امید کوچک برای فرزندم بنویسم."],
    ["ماه چهارم", "برای خودت زمانی کوتاه و بی‌فشار کنار بگذار؛ لازم نیست هر روز حال یکسانی داشته باشی.", "چه کسی می‌تواند در این روزها پشتیبان من باشد؟"],
    ["ماه پنجم", "این دفتر جای ثبت پرسش‌ها و تجربه‌های شخصی توست؛ پرسش‌های پزشکی را برای گفت‌وگو با مراقب سلامت نگه دار.", "پرسش‌هایی که می‌خواهم در ویزیت بعدی بپرسم."],
    ["ماه ششم", "با آرامش به نیازهای خودت توجه کن و درباره نگرانی‌ها یا تغییرات بدنی با مراقب سلامت صحبت کن.", "چه چیزی را لازم است با پزشک یا ماما در میان بگذارم؟"],
    ["ماه هفتم", "می‌توانی برای روزهای پیش رو از همراهان قابل اعتماد کمک بخواهی و خواسته‌هایت را یادداشت کنی.", "برای احساس امنیت و آرامش بیشتر به چه حمایتی نیاز دارم؟"],
    ["ماه هشتم", "آمادگی هر خانواده متفاوت است؛ قدم‌های کوچک و متناسب با شرایط خودت کافی است.", "چه چیزهایی را دوست دارم با همراهانم هماهنگ کنم؟"],
    ["ماه نهم", "به خودت یادآوری کن که لازم نیست همه چیز بی‌نقص باشد. برای راهنمایی‌های زایمان با تیم درمانت در ارتباط بمان.", "پیامی از عشق و امید برای فرزندم بنویسم."]
  ];

  function renderMonths() {
    if (!months) return;
    const saved = readMonthNotes();
    months.innerHTML = `
      <div class="library-heading"><h2>ماه‌های بارداری</h2><p>آشنایی آرام با رشد جنین و ثبت خاطره‌های این مسیر</p></div>
      <div class="month-calendar-panel" id="pregnancyCalendar">
        <h3 id="pregnancyCalendarTitle">${document.documentElement.lang === "en" ? "Pregnancy calendar" : "تقویم بارداری"}</h3>
        <p id="pregnancyCalendarIntro">${document.documentElement.lang === "en" ? "Enter the first day of your last menstrual period to estimate pregnancy age and due date." : "تاریخ اولین روز آخرین قاعدگی را وارد کن تا سن تقریبی بارداری و تاریخ احتمالی زایمان نمایش داده شود."}</p>
        <label for="pregnancyLmpDate" id="pregnancyLmpLabel">${document.documentElement.lang === "en" ? "First day of last menstrual period" : "اولین روز آخرین قاعدگی"}</label>
        <input id="pregnancyLmpDate" type="text" inputmode="numeric" autocomplete="off" placeholder="۱۴۰۵/۰۱/۰۱">
        <div class="month-calendar-result" id="pregnancyCalendarResult" aria-live="polite">${document.documentElement.lang === "en" ? "Your estimated pregnancy week and day will appear here." : "پس از ثبت تاریخ، هفته و روز بارداری اینجا نمایش داده می‌شود."}</div>
        <p class="month-calendar-note" id="pregnancyCalendarNote">${document.documentElement.lang === "en" ? "This is an estimate based on the date entered. Ultrasound dating and your clinician’s guidance take priority." : "این محاسبه برآوردی بر پایه تاریخ واردشده است؛ سونوگرافی و نظر پزشک یا ماما برای تعیین سن بارداری و موعد زایمان اولویت دارد."}</p>
        <button type="button" class="text-button" id="clearPregnancyDate">${document.documentElement.lang === "en" ? "Clear saved date" : "پاک کردن تاریخ ذخیره‌شده"}</button>
      </div>
      <div class="month-guide-heading"><h3>راهنمای رشد جنین</h3><p>برای آشنایی آرام با مسیر رشد؛ ماه‌بندی تقریبی است و سن بارداری دقیق را باید بر اساس پرونده و نظر مراقب سلامت در نظر گرفت.</p></div>
      <div class="month-guide-list" id="monthGuideList"></div>
      <p class="month-source">مبنای علمی: <a href="https://www.nhsinform.scot/ready-steady-baby/pregnancy/your-baby-s-development/how-your-baby-develops-week-to-week/" target="_blank" rel="noopener noreferrer">راهنمای رشد جنین، NHS Inform</a></p>
      <div class="month-guide-heading"><h3>دفتر همراهی ماه‌به‌ماه</h3><p>یادداشت‌هایی آرام برای ثبت احساسات و خاطره‌ها</p></div>
      <div class="library-list" id="monthEntries"></div>
      <div class="month-disclaimer">این بخش دفتر یادداشت و همراهی عاطفی است، نه راهنمای تشخیص یا درمان. برای پرسش‌های پزشکی و علائم نگران‌کننده با پزشک یا ماما تماس بگیر.</div>
    `;
    addBackButton(months, showHome);

    // تقویم بارداری: محاسبه تقریبی بر پایه اولین روز آخرین قاعدگی.
    const lmpInput = months.querySelector("#pregnancyLmpDate");
    const calendarResult = months.querySelector("#pregnancyCalendarResult");
    const calendarNote = months.querySelector("#pregnancyCalendarNote");
    const clearPregnancyDate = months.querySelector("#clearPregnancyDate");
    let calendarEnglish = document.documentElement.lang === "en";
    const lmpKey = "hamrah-madar-lmp-date";
    const persianCalendar = new Intl.DateTimeFormat("en-u-ca-persian", {
      year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC"
    });
    const readPersianParts = date => {
      const parts = Object.fromEntries(persianCalendar.formatToParts(date).map(part => [part.type, part.value]));
      return [Number(parts.year), Number(parts.month), Number(parts.day)];
    };
    const toPersianDate = iso => {
      const [y, m, d] = iso.split("-").map(Number);
      const [jy, jm, jd] = readPersianParts(new Date(Date.UTC(y, m - 1, d)));
      return [jy, String(jm).padStart(2, "0"), String(jd).padStart(2, "0")].join("/");
    };
    const toGregorianDate = value => {
      const normalized = value.replace(/[۰-۹٠-٩]/g, digit => {
        const fa = "۰۱۲۳۴۵۶۷۸۹", ar = "٠١٢٣٤٥٦٧٨٩";
        const index = fa.indexOf(digit);
        return String(index >= 0 ? index : ar.indexOf(digit));
      }).trim();
      const match = normalized.match(/^(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})$/);
      if (!match) return null;
      const [jy, jm, jd] = match.slice(1).map(Number);
      if (jm < 1 || jm > 12 || jd < 1 || jd > (jm <= 6 ? 31 : jm <= 11 ? 30 : 30)) return null;
      const target = [jy, jm, jd];
      const start = Date.UTC(jy + 620, 0, 1);
      const end = Date.UTC(jy + 624, 0, 1);
      let low = Math.floor(start / 86400000), high = Math.floor(end / 86400000);
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const date = new Date(mid * 86400000);
        const actual = readPersianParts(date);
        const compare = actual[0] - target[0] || actual[1] - target[1] || actual[2] - target[2];
        if (compare === 0) {
          const gy = date.getUTCFullYear(), gm = String(date.getUTCMonth() + 1).padStart(2, "0"), gd = String(date.getUTCDate()).padStart(2, "0");
          return [gy, gm, gd].join("-");
        }
        if (compare < 0) low = mid + 1;
        else high = mid - 1;
      }
      return null;
    };
    const getInputIso = () => {
      if (!lmpInput.value) return "";
      if (calendarEnglish) return /^\d{4}-\d{2}-\d{2}$/.test(lmpInput.value) ? lmpInput.value : null;
      return toGregorianDate(lmpInput.value);
    };
    const setCalendarInputLanguage = () => {
      const previousIso = getInputIso() || librarySafeGet(lmpKey) || "";
      calendarEnglish = document.documentElement.lang === "en";
      lmpInput.type = calendarEnglish ? "date" : "text";
      lmpInput.inputMode = calendarEnglish ? "none" : "numeric";
      lmpInput.placeholder = calendarEnglish ? "YYYY-MM-DD" : "۱۴۰۵/۰۱/۰۱";
      lmpInput.max = calendarEnglish ? todayIso : "";
      lmpInput.value = previousIso ? (calendarEnglish ? previousIso : toPersianDate(previousIso)) : "";
      const label = months.querySelector("#pregnancyLmpLabel");
      label.textContent = calendarEnglish ? "First day of last menstrual period (Gregorian)" : "اولین روز آخرین قاعدگی (شمسی)";
      showPregnancyAge();
    };
    const now = new Date();
    const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const todayIso = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
    const savedLmp = librarySafeGet(lmpKey);
    const showPregnancyAge = () => {
      const value = getInputIso();
      if (value === null) {
        calendarResult.textContent = calendarEnglish ? "Enter a valid Gregorian date (YYYY-MM-DD)." : "تاریخ شمسی را به شکل سال/ماه/روز و به‌درستی وارد کن.";
        return;
      }
      if (!value) {
        calendarResult.textContent = calendarEnglish
          ? "Choose a date to see the estimated pregnancy week and day."
          : "برای نمایش هفته و روز تقریبی بارداری، تاریخ را انتخاب کن.";
        calendarNote.hidden = false;
        return;
      }
      const parts = value.split("-").map(Number);
      const startUtc = Date.UTC(parts[0], parts[1] - 1, parts[2]);
      const parsed = new Date(startUtc);
      if (parsed.getUTCFullYear() !== parts[0] || parsed.getUTCMonth() !== parts[1] - 1 || parsed.getUTCDate() !== parts[2] || startUtc > todayUtc) {
        calendarResult.textContent = calendarEnglish ? "Please enter a valid date that is not in the future." : "لطفاً یک تاریخ معتبر در گذشته یا امروز انتخاب کن.";
        return;
      }
      const elapsedDays = Math.floor((todayUtc - startUtc) / 86400000);
      if (elapsedDays > 300) {
        calendarResult.textContent = calendarEnglish ? "This date is more than 300 days ago. Please check the date." : "از این تاریخ بیش از ۳۰۰ روز گذشته است؛ لطفاً تاریخ را بررسی کن.";
        return;
      }
      const weeks = Math.floor(elapsedDays / 7);
      const days = elapsedDays % 7;
      const due = new Date(startUtc + 280 * 86400000);
      const dueText = new Intl.DateTimeFormat(calendarEnglish ? "en-GB" : "fa-IR", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(due);
      const ageText = calendarEnglish
        ? `Estimated pregnancy age: ${weeks} weeks and ${days} days`
        : `سن تقریبی بارداری: ${new Intl.NumberFormat("fa-IR").format(weeks)} هفته و ${new Intl.NumberFormat("fa-IR").format(days)} روز`;
      const dueLabel = calendarEnglish ? "Estimated due date" : "تاریخ احتمالی زایمان";
      calendarResult.textContent = `${ageText} · ${dueLabel}: ${dueText}`;
      calendarNote.hidden = false;
      librarySafeSet(lmpKey, value);
    };
    lmpInput.addEventListener("change", showPregnancyAge);
    document.addEventListener("languagechange", setCalendarInputLanguage);
    clearPregnancyDate.addEventListener("click", () => {
      lmpInput.value = "";
      librarySafeRemove(lmpKey);
      showPregnancyAge();
    });
    if (savedLmp && /^\d{4}-\d{2}-\d{2}$/.test(savedLmp)) {
      lmpInput.value = calendarEnglish ? savedLmp : toPersianDate(savedLmp);
    }
    setCalendarInputLanguage();

    const guideContainer = months.querySelector("#monthGuideList");
    pregnancyMonthGuide.forEach(([title, weeks, description], index) => {
      const details = document.createElement("details");
      details.className = "month-card";
      const summary = document.createElement("summary");
      const number = document.createElement("span");
      number.className = "month-number";
      number.dataset.numberValue = String(index + 1);
      number.textContent = new Intl.NumberFormat(document.documentElement.lang === "en" ? "en-US" : "fa-IR").format(index + 1);
      const label = document.createElement("span");
      label.className = "month-title";
      label.textContent = title;
      const range = document.createElement("span");
      range.className = "month-weeks";
      range.textContent = weeks;
      summary.append(number, label, range);
      const detail = document.createElement("p");
      detail.textContent = description;
      details.append(summary, detail);
      guideContainer.appendChild(details);
    });

    const container = months.querySelector("#monthEntries");
    monthEntries.forEach(([title, description, prompt], index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "library-item";
      const label = document.createElement("strong");
      label.textContent = title;
      const state = document.createElement("small");
      state.className = "item-state";
      state.textContent = saved[index] ? "یادداشت ذخیره‌شده داری" : "برای نوشتن و ثبت خاطره انتخاب کن";
      const wrap = document.createElement("span");
      wrap.style.flex = "1";
      wrap.append(label, state);
      const arrow = document.createElement("span");
      arrow.className = "library-arrow";
      arrow.textContent = "›";
      button.append(wrap, arrow);
      button.addEventListener("click", () => openMonthNote(index, description, prompt));
      container.appendChild(button);
    });
  }

  const pregnancyMonthCare = [
    "برای شروع مراقبت‌های بارداری و مرور داروها، مکمل‌ها و بیماری‌های زمینه‌ای با پزشک یا ماما هماهنگ کن.",
    "پرسش‌ها و نگرانی‌هایت را یادداشت کن و درباره برنامه ویزیت‌ها و آزمایش‌های لازم از مراقب سلامت راهنمایی بگیر.",
    "در ویزیت‌ها درباره نتیجه بررسی‌ها و مراقبت‌های مناسب ادامه بارداری سؤال کن؛ دارو را خودسرانه شروع یا قطع نکن.",
    "به خواب، تغذیه متنوع و حمایت عاطفی توجه کن و هر تغییر نگران‌کننده را با مراقب سلامت در میان بگذار.",
    "اگر حرکت‌های جنین را احساس می‌کنی، به الگوی معمول آن توجه کن و پرسش‌هایت را در ویزیت مطرح کن.",
    "برنامه مراقبت و آزمایش‌های توصیه‌شده را با پزشک یا ماما مرور کن و تغییرات جسمی را یادداشت کن.",
    "درباره برنامه زایمان، محل مراجعه و فرد همراه مورد اعتمادت با تیم مراقبت گفت‌وگو کن.",
    "وسایل و پشتیبانی موردنیاز پس از تولد را متناسب با شرایط خانواده آرام‌آرام آماده کن.",
    "حرکت جنین را تا زمان زایمان بشناس؛ اگر کاهش یا تغییر محسوس دارد، بی‌درنگ با واحد مامایی یا زایشگاه تماس بگیر."
  ];

  function openMonthNote(index, description, prompt) {
    const [title] = monthEntries[index];
    const [guideTitle, weeks, growth] = pregnancyMonthGuide[index];
    const saved = readMonthNotes();
    months.innerHTML = `
      <button class="library-back" id="monthBack" type="button">← بازگشت به ماه‌ها</button>
      <div class="library-heading"><h2>${title}</h2><p>${description}</p></div>
      <div class="month-detail-panel">
        <h3>رشد جنین در این ماه</h3>
        <p class="month-weeks">${weeks}</p>
        <p>${growth}</p>
      </div>
      <div class="month-detail-panel">
        <h3>یادآوری‌های مراقبتی</h3>
        <p>${pregnancyMonthCare[index]}</p>
        <p class="month-disclaimer">این یادآوری‌ها عمومی‌اند و جایگزین برنامه مراقبتی فردی نیستند؛ توصیه پزشک یا مامای خودت را در اولویت قرار بده.</p>
      </div>
      <div class="month-detail-panel">
        <h3>خاطره‌های ثبت‌شده در این ماه</h3>
        <div id="monthDiaryMemories" class="month-diary-memories"></div>
      </div>
      <div class="month-detail-panel">
        <h3>دفتر دل مادر</h3>
        <label for="monthNote">${prompt}</label>
        <textarea id="monthNote" rows="7" maxlength="3000" placeholder="اینجا برای خودت و فرزندت بنویس..."></textarea>
        <button class="calm-start" id="saveMonthNote" type="button">ذخیره یادداشت</button>
        <p id="monthSaveStatus" role="status" aria-live="polite"></p>
      </div>
    `;
    const memoriesBox = months.querySelector("#monthDiaryMemories");
    let memories = [];
    try {
      const raw = librarySafeGet("hamrah-madar-mother-diary");
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) memories = parsed.filter(item => {
        if (!item || typeof item.date !== "string" || typeof item.text !== "string") return false;
        const due = librarySafeGet("hamrah-madar-pregnancy-due-date");
        if (!isValidDiaryDate(due) || !isValidDiaryDate(item.date)) return false;
        const dueParts = due.split("-").map(Number);
        const dateParts = item.date.split("-").map(Number);
        const dueDay = Date.UTC(dueParts[0], dueParts[1]-1, dueParts[2]) / 86400000;
        const entryDay = Date.UTC(dateParts[0], dateParts[1]-1, dateParts[2]) / 86400000;
        const gestationalDays = entryDay - (dueDay - 280);
        if (gestationalDays < 0 || gestationalDays > 280) return false;
        const entryMonth = Math.min(9, Math.floor(gestationalDays / (280 / 9)) + 1);
        return entryMonth === index + 1;
      });
    } catch (_) { memories = []; }
    if (!memories.length) {
      const empty = document.createElement("p");
      empty.textContent = "هنوز خاطره‌ای با تاریخ این ماه پیوند نخورده است. با ثبت تاریخ تقریبی زایمان در تقویم، خاطره‌ها به ماه مربوط وصل می‌شوند.";
      memoriesBox.appendChild(empty);
    } else {
      memories.sort((a,b) => a.date.localeCompare(b.date)).forEach(memory => {
        const card = document.createElement("article");
        card.className = "month-memory-card";
        const heading = document.createElement("strong");
        heading.textContent = memory.title || "یک خاطره مادرانه";
        const date = document.createElement("time");
        date.dateTime = memory.date;
        date.textContent = memory.date;
        const body = document.createElement("p");
        body.textContent = memory.text;
        card.append(heading, date, body);
        memoriesBox.appendChild(card);
      });
    }
    months.querySelector("#monthNote").value = saved[index] || "";
    months.querySelector("#monthBack").addEventListener("click", renderMonths);
    const noteField = months.querySelector("#monthNote");
    const saveNote = () => {
      const notes = readMonthNotes();
      notes[index] = noteField.value;
      const savedSuccessfully = librarySafeSet("hamrah-madar-month-notes", JSON.stringify(notes));
      months.querySelector("#monthSaveStatus").textContent = savedSuccessfully
        ? "یادداشتت در همین دستگاه ذخیره شد."
        : "ذخیره‌سازی در این مرورگر در دسترس نیست؛ پیش از بستن صفحه، نوشته‌ات را کپی کن.";
      return savedSuccessfully;
    };
    noteField.addEventListener("input", saveNote);
    months.querySelector("#saveMonthNote").addEventListener("click", saveNote);
    const heading = months.querySelector("h2");
    if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  window.addEventListener("hamrah-open-pregnancy-month", event => {
    const index = Number(event.detail?.month) - 1;
    if (!Number.isInteger(index) || index < 0 || index >= monthEntries.length) return;
    openCategory("months");
    const [title, description, prompt] = monthEntries[index];
    openMonthNote(index, description, prompt);
  });

  const birthPrepItems = [
    ["گفت‌وگو با پزشک یا ماما درباره محل و شیوه مراقبت هنگام زایمان"],
    ["نوشتن شماره تماس زایشگاه، ماما یا واحد مامایی"],
    ["هماهنگی رفت‌وآمد و مسیر جایگزین برای رسیدن به مرکز درمانی"],
    ["انتخاب همراه مورد اعتماد و گفت‌وگو درباره حمایت موردنیاز"],
    ["آماده‌کردن مدارک، پرونده بارداری و نتایج آزمایش‌ها"],
    ["آماده‌کردن وسایل موردنیاز مادر و نوزاد طبق راهنمای زایشگاه"],
    ["پرسیدن درباره تماس پوست‌به‌پوست و شروع تغذیه نوزاد، در صورت امکان"],
    ["هماهنگی کمک و استراحت مادر در روزهای پس از تولد"]
  ];

  function renderBirthPrep() {
    const key = "hamrah-madar-birth-prep";
    let saved = {};
    try {
      const raw = librarySafeGet(key);
      const parsed = raw ? JSON.parse(raw) : {};
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) saved = parsed;
    } catch (_) { saved = {}; }

    birthPrep.innerHTML = `
      <button class="library-back" id="birthPrepBack" type="button">← بازگشت به فهرست</button>
      <div class="library-heading">
        <h2>آمادگی برای زایمان</h2>
        <p>قرار نیست همه‌چیز بی‌نقص باشد؛ قدم‌های کوچک و هماهنگی با تیم مراقبت کافی است.</p>
      </div>
      <div class="birth-prep-progress" id="birthPrepProgress" role="status" aria-live="polite"></div>
      <div class="month-detail-panel">
        <h3>چک‌لیست روزهای پیش رو</h3>
        <p>هر مورد را هر زمان آماده شد علامت بزن. وضعیت روی همین دستگاه ذخیره می‌شود.</p>
        <div id="birthPrepChecklist" class="birth-prep-checklist"></div>
      </div>
      <div class="month-detail-panel">
        <h3>خواسته‌ها و ترجیحات من</h3>
        <p>می‌توانی خواسته‌هایت درباره همراه، آرامش، ارتباط و مراقبت پس از تولد را برای گفت‌وگو با تیم درمان بنویسی.</p>
        <label for="birthPrepNote">یادداشت شخصی من</label>
        <textarea id="birthPrepNote" rows="6" maxlength="4000" placeholder="دوست دارم تیم مراقبت چه چیزهایی درباره من بداند؟"></textarea>
        <p id="birthPrepSaveStatus" role="status" aria-live="polite"></p>
      </div>
      <div class="month-detail-panel">
        <h3>یادآوری مهم</h3>
        <p>این چک‌لیست جایگزین راهنمایی پزشکی نیست. اگر حرکت جنین کمتر یا متفاوت از الگوی معمول شد، خونریزی، خروج مایع یا نشانه نگران‌کننده دیگری داشتی، منتظر تکمیل چک‌لیست نمان و فوراً با زایشگاه یا خدمات فوریت‌های پزشکی محل زندگی‌ات تماس بگیر.</p>
      </div>
    `;
    birthPrep.querySelector("#birthPrepBack").addEventListener("click", showHome);
    const checklist = birthPrep.querySelector("#birthPrepChecklist");
    const progress = birthPrep.querySelector("#birthPrepProgress");
    const updateProgress = () => {
      const count = birthPrepItems.filter((_, index) => !!saved.checked?.[index]).length;
      const locale = document.documentElement.lang === "en" ? "en-US" : "fa-IR";
      const format = value => new Intl.NumberFormat(locale).format(value);
      progress.textContent = document.documentElement.lang === "en"
        ? `${format(count)} of ${format(birthPrepItems.length)} items ready.`
        : `${format(count)} از ${format(birthPrepItems.length)} مورد آماده شده است.`;
    };
    birthPrepItems.forEach(([label], index) => {
      const row = document.createElement("label");
      row.className = "birth-prep-item";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = !!saved.checked?.[index];
      const text = document.createElement("span");
      text.textContent = label;
      checkbox.addEventListener("change", () => {
        saved.checked = saved.checked && typeof saved.checked === "object" ? saved.checked : {};
        saved.checked[index] = checkbox.checked;
        const savedOk = librarySafeSet(key, JSON.stringify(saved));
        const saveStatus = birthPrep.querySelector("#birthPrepSaveStatus");
        if (saveStatus) {
          const message = savedOk
            ? "وضعیت چک‌لیست در همین دستگاه ذخیره شد."
            : "ذخیره‌سازی در دسترس نیست؛ وضعیت چک‌لیست را پیش از بستن صفحه یادداشت کن.";
          saveStatus.textContent = window.translateAppText
            ? window.translateAppText(message, document.documentElement.lang === "en" ? "en" : "fa")
            : message;
        }
        updateProgress();
      });
      row.append(checkbox, text);
      checklist.appendChild(row);
    });
    const note = birthPrep.querySelector("#birthPrepNote");
    note.value = typeof saved.note === "string" ? saved.note : "";
    note.addEventListener("input", () => {
      saved.note = note.value;
      const ok = librarySafeSet(key, JSON.stringify(saved));
      birthPrep.querySelector("#birthPrepSaveStatus").textContent = ok
        ? "یادداشتت در همین دستگاه ذخیره شد."
        : "ذخیره‌سازی در دسترس نیست؛ نوشته‌ات را پیش از بستن صفحه کپی کن.";
    });
    updateProgress();
    document.addEventListener("languagechange", updateProgress);
    const heading = birthPrep.querySelector("h2");
    if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
  }

  // پیشنهادهای موضوعی تلاوت در هر ماه؛ نه دستور عبادی یا ادعای اثر پزشکی
  const pregnancySurahPlan = [
    ["ماه اول", "سوره الرحمن", "تأمل در نعمت‌ها و رحمت خداوند"],
    ["ماه دوم", "سوره شرح", "یادآوری امید و گشایش در کنار دشواری‌ها"],
    ["ماه سوم", "سوره یوسف", "تأمل در صبر، امید و توکل"],
    ["ماه چهارم", "سوره لقمان", "توجه به حکمت و سفارش‌های لقمان درباره تربیت فرزند"],
    ["ماه پنجم", "سوره مریم", "تأمل در روایت حضرت مریم و توکل بر خدا"],
    ["ماه ششم", "سوره الرحمن", "یادآوری نعمت‌ها و شکرگزاری"],
    ["ماه هفتم", "سوره لقمان", "تأمل در مهر، حکمت و تربیت"],
    ["ماه هشتم", "سوره شرح", "آرامش دل و امید به گشایش"],
    ["ماه نهم", "سوره مریم", "همراهی معنوی با روایت مادرانه حضرت مریم"]
  ];

  function renderPregnancyQuran() {
    pregnancyQuran.innerHTML = `
      <div class="library-heading"><h2>قرآن و سوره‌های دوران بارداری</h2><p>هر ماه، فرصتی تازه برای خلوتی شیرین با خدا و سپردن دل به مهربانی او</p></div>
      <div class="library-list" id="pregnancySurahList"></div>
      <div class="month-disclaimer">مادر نازنین، این تقسیم‌بندی ماهانه فقط یک پیشنهاد موضوعی برای انس و تأمل است؛ برای هیچ ماهی سوره واجب یا اختصاصی تعیین نشده و اثر پزشکی یا تضمینی هم به آن نسبت داده نمی‌شود. هر سوره را هر زمان که دلت خواست بخوان؛ با آرامش، عشق و امید. می‌توانی ترتیب را تغییر بدهی یا هر سوره‌ای را که دوست داری انتخاب کنی. متن کامل و قرائت صوتی سوره‌ها در بخش قرآن همراه توست.</div>
    `;
    addBackButton(pregnancyQuran, showHome);
    const container = pregnancyQuran.querySelector("#pregnancySurahList");
    pregnancySurahPlan.forEach(([month, surah, reason]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "library-item";
      const label = document.createElement("strong");
      label.textContent = month;
      const detail = document.createElement("small");
      detail.textContent = `${surah} — ${reason}`;
      const wrap = document.createElement("span");
      wrap.style.flex = "1";
      wrap.append(label, detail);
      const arrow = document.createElement("span");
      arrow.className = "library-arrow";
      arrow.textContent = "›";
      button.append(wrap, arrow);
      button.addEventListener("click", () => {
        const match = surahs.find((item) => item[1] === surah);
        if (!match || !surahSelect) return;
        surahSelect.value = match[0];
        hideAll();
        quran.classList.remove("library-hidden");
        surahSelect.dispatchEvent(new Event("change", { bubbles: true }));
        // بازگشت از مطالعه سوره به همان فهرست موضوعی ماه‌های بارداری
        addBackButton(quran, () => openCategory("pregnancyQuran"));
        window.scrollTo(0, 0);
      });
      container.appendChild(button);
    });
  }

  function renderMotherWhispers() {
    const whispers = [
      ["فرزند نازنینم، حضورت از همین امروز در قلب من جای ویژه‌ای دارد. با عشق برایت دعا می‌کنم و روزهای آمدنت را به خدا می‌سپارم."],
      ["خدای مهربان، دل کوچک فرزندم را سرشار از آرامش و زندگی‌مان را لبریز از مهر و برکت کن."],
      ["عزیز دلم، هر روز با امید و محبت به تو فکر می‌کنم؛ باشد که مسیرمان زیر سایه لطف خدا روشن باشد."],
      ["پروردگارا، به من دلی آرام، صبری مهربان و توان همراهی با فرزندم عطا کن."],
      ["فرزندم، لازم نیست چیزی بگویی؛ همین که با عشق به یادت هستم، این لحظه را برایم شیرین می‌کند."]
    ];
    motherWhispers.innerHTML = `
      <div class="library-heading">
        <h2>نجواهای مادرانه ♡</h2>
        <p>چند جمله از جنس عشق؛ برای زمزمه‌ای آرام در کنار فرزندت</p>
      </div>
      <div class="library-list" id="whisperList"></div>
      <div class="month-disclaimer">مادر نازنین، هر جمله را دوست داشتی بخوان یا با زبان دل خودت تغییر بده. همین لحظه‌های ساده و عاشقانه ارزشمندند.</div>
    `;
    addBackButton(motherWhispers, showHome);
    const container = motherWhispers.querySelector("#whisperList");
    whispers.forEach(([message], index) => {
      const card = document.createElement("article");
      card.className = "library-item";
      card.style.cursor = "default";
      card.textContent = message;
      card.setAttribute("lang", "fa");
      container.appendChild(card);
    });
  }


  // دعاهای قرآنی برای مادر و فرزند؛ متن آیات با نشانی دقیق سوره و آیه
  function renderMotherPrayer() {
    const prayers = [
      {
        title: "دعای زکریا برای فرزند پاکیزه",
        reference: "سوره آل‌عمران، آیه ۳۸",
        arabic: "رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ",
        meaning: "پروردگارا، از جانب خود فرزندی پاکیزه به من عطا کن؛ همانا تو شنونده دعایی.",
        url: "https://quran.com/3/38"
      },
      {
        title: "دعای حضرت ابراهیم برای خود و فرزندانش",
        reference: "سوره ابراهیم، آیه ۴۰",
        arabic: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
        meaning: "پروردگارا، مرا برپادارنده نماز قرار ده و از فرزندانم نیز؛ پروردگارا، دعایم را بپذیر.",
        url: "https://quran.com/14/40"
      },
      {
        title: "دعای قرآنی برای روشنی چشم خانواده",
        reference: "سوره فرقان، آیه ۷۴",
        arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
        meaning: "پروردگارا، از همسران و فرزندانمان مایه روشنی چشم ما قرار ده و ما را پیشوای پرهیزگاران گردان.",
        url: "https://quran.com/25/74"
      }
    ];
    motherPrayer.innerHTML = `
      <div class="library-heading">
        <h2>دعای مادر برای فرزند ♡</h2>
        <p>آیه‌هایی از قرآن برای نجوا با خدا و سپردن عزیزترین امیدها به مهربانی او</p>
      </div>
      <div class="mother-prayer-list" id="motherPrayerList"></div>
      <p class="month-disclaimer">این‌ها دعاهای قرآنی‌اند و خواندنشان فرصتی برای انس و گفت‌وگو با خداست؛ نه تکلیف روزانه و نه وعده نتیجه‌ای خاص. هر زمان که دلت خواست، می‌توانی یکی را بخوانی یا فقط به معنایش دل بسپاری.</p>
    `;
    addBackButton(motherPrayer, showHome);
    const container = motherPrayer.querySelector("#motherPrayerList");
    prayers.forEach((prayer) => {
      const card = document.createElement("article");
      card.className = "mother-prayer-card";
      const heading = document.createElement("h3");
      heading.textContent = prayer.title;
      const reference = document.createElement("small");
      reference.className = "mother-prayer-reference";
      reference.textContent = prayer.reference;
      const arabic = document.createElement("p");
      arabic.className = "mother-prayer-arabic";
      arabic.lang = "ar";
      arabic.dir = "rtl";
      arabic.textContent = prayer.arabic;
      const meaning = document.createElement("p");
      meaning.className = "mother-prayer-meaning";
      meaning.textContent = prayer.meaning;
      const source = document.createElement("a");
      source.href = prayer.url;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.textContent = "مشاهده آیه در قرآن";
      const actions = document.createElement("div");
      actions.className = "mother-prayer-actions";
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "mother-prayer-copy";
      copy.textContent = "کپی دعا و ترجمه";
      const copyStatus = document.createElement("small");
      copyStatus.className = "mother-prayer-copy-status";
      copyStatus.setAttribute("role", "status");
      copyStatus.setAttribute("aria-live", "polite");
      copy.addEventListener("click", async () => {
        const content = heading.textContent + "\\n" + reference.textContent + "\\n" + arabic.textContent + "\\n" + meaning.textContent;
        try {
          if (!navigator.clipboard || !navigator.clipboard.writeText) {
            throw new Error("Clipboard unavailable");
          }
          await navigator.clipboard.writeText(content);
          copyStatus.textContent = "متن دعا و ترجمه کپی شد.";
        } catch (error) {
          copyStatus.textContent = "کپی خودکار در این مرورگر در دسترس نیست؛ می‌توانی متن را انتخاب کنی.";
        }
      });
      actions.append(copy, copyStatus);
      card.append(heading, reference, arabic, meaning, source, actions);
      container.appendChild(card);
    });
  }

  function renderHeartNotes() {
    heartNotes.innerHTML = `
      <div class="library-heading">
        <h2>خلوت دل با خدا</h2>
        <p>اینجا می‌توانی هر چه در دل داری، با زبان خودت بنویسی؛ شکر، امید، نگرانی‌ها، آرزوها و دعاهایت.</p>
      </div>
      <label for="heartNoteText">نجوای امروز من</label>
      <textarea id="heartNoteText" rows="9" maxlength="5000" placeholder="خدایا... هر چه در دلت هست بنویس."></textarea>
      <button class="calm-start" id="saveHeartNote" type="button">نگهداری نوشته‌ام</button>
      <button class="library-back" id="clearHeartNote" type="button">پاک کردن نوشته</button>
      <p id="heartNoteStatus" role="status" aria-live="polite"></p>
      <div class="month-disclaimer">این خلوت، فقط برای دل توست. هر زمان خواستی بنویس و هر زمان نخواستی، فقط در آرامش بمان. نوشته‌ها فقط در حافظه همین دستگاه ذخیره می‌شوند و با پاک‌کردن داده‌های مرورگر ممکن است از بین بروند.</div>
    `;
    addBackButton(heartNotes, showHome);
    const field = heartNotes.querySelector("#heartNoteText");
    field.value = librarySafeGet("hamrah-madar-heart-note") || "";
    const saveHeartNote = () => {
      const savedSuccessfully = librarySafeSet("hamrah-madar-heart-note", field.value);
      heartNotes.querySelector("#heartNoteStatus").textContent = savedSuccessfully
        ? "نوشته‌ات روی همین دستگاه نگهداری شد."
        : "ذخیره‌سازی در این مرورگر در دسترس نیست؛ پیش از بستن صفحه، نوشته‌ات را کپی کن.";
      return savedSuccessfully;
    };
    field.addEventListener("input", saveHeartNote);
    heartNotes.querySelector("#saveHeartNote").addEventListener("click", saveHeartNote);
    heartNotes.querySelector("#clearHeartNote").addEventListener("click", () => {
      const confirmation = "نوشته قبلی پاک شود؟";
      const message = window.translateAppText
        ? window.translateAppText(confirmation)
        : confirmation;
      if (!window.confirm(message)) return;
      const cleared = librarySafeRemove("hamrah-madar-heart-note");
      if (cleared) field.value = "";
      heartNotes.querySelector("#heartNoteStatus").textContent = cleared
        ? "نوشته قبلی پاک شد؛ هر وقت خواستی می‌توانی دوباره بنویسی."
        : "امکان پاک‌کردن ذخیره‌شده در این مرورگر فراهم نیست.";
    });
  }

  // باز کردن دسته‌بندی
  function openCategory(category) {
    currentCategory = category;
    currentSearchQuery = "";
    setBottomActive(
      category === "quran" ? "libraryQuranBtn" :
      category === "duas" ? "libraryDuaBtn" :
      category === "months" ? "libraryMonthsBtn" : null
    );

    if (category === "heartNotes") {
      hideAll();
      heartNotes.classList.remove("library-hidden");
      renderHeartNotes();
      window.scrollTo(0, 0);
      return;
    }

    if (category === "motherWhispers") {
      hideAll();
      motherWhispers.classList.remove("library-hidden");
      renderMotherWhispers();
      window.scrollTo(0, 0);
      return;
    }

    if (category === "motherPrayer") {
      hideAll();
      motherPrayer.classList.remove("library-hidden");
      renderMotherPrayer();
      window.scrollTo(0, 0);
      return;
    }

    if (category === "pregnancyQuran") {
      hideAll();
      pregnancyQuran.classList.remove("library-hidden");
      renderPregnancyQuran();
      window.scrollTo(0, 0);
      return;
    }

    if (category === "birthPrep") {
      hideAll();
      birthPrep.classList.remove("library-hidden");
      renderBirthPrep();
      window.scrollTo(0, 0);
      return;
    }

    if (category === "noorShield") {
      showNoorShield();
      return;
    }

    if (category === "calm") {
      showCalmMoment();
      return;
    }

    if (category === "cheleh" || category === "months") {
      hideAll();

      const target = category === "cheleh" ? cheleh : months;

      if (target) {
        target.classList.remove("library-hidden");
        if (category === "months") renderMonths();
        addBackButton(target, showHome);
      }

      return;
    }

    let items = [];

    if (category === "quran") {
      items = surahs.map(item => ({
        id: item[0],
        title: item[1],
        type: "quran"
      }));
    } else {
      items = getDuaItems(category);
    }

    currentItems = items;
    renderList(items);
  }


  // مجموعه‌ای برای قرائت و پناه‌جویی؛ بدون وعده اثر قطعی یا درمانی
  function showNoorShield() {
    hideAll();
    noorShield.classList.remove("library-hidden");
    noorShield.innerHTML = `
      <button type="button" class="library-back" id="noorBack">← بازگشت به فهرست</button>
      <div class="noor-heading">
        <span class="noor-symbol">✧</span>
        <h2>آیات آرامش و پناه‌جویی</h2>
        <p>چند آیه و سوره برای لحظه‌های خلوت، یاد خدا و آرام‌گرفتن دل</p>
      </div>
      <p class="noor-intro">هر بخش را که دوست داری انتخاب کن. متن و قرائت از بخش قرآن برنامه باز می‌شود.</p>
      <div class="noor-verse-list">
        <button type="button" class="noor-verse" data-surah="2" data-ayah="255">
          <strong>آیت‌الکرسی</strong>
          <span>سوره بقره، آیه ۲۵۵</span>
          <small>پس از بازشدن سوره بقره، به آیه ۲۵۵ برو.</small>
        </button>
        <button type="button" class="noor-verse" data-surah="112">
          <strong>سوره اخلاص</strong>
          <span>توحید و یگانگی خداوند</span>
        </button>
        <button type="button" class="noor-verse" data-surah="113">
          <strong>سوره فلق</strong>
          <span>پناه‌جویی به پروردگار سپیده‌دم</span>
        </button>
        <button type="button" class="noor-verse" data-surah="114">
          <strong>سوره ناس</strong>
          <span>پناه‌جویی به پروردگار مردم</span>
        </button>
      </div>
      <p class="noor-note">این مجموعه برای انس با قرآن و آرامش معنوی فراهم شده است؛ جایگزین مراقبت پزشکی یا تضمین‌کننده نتیجه‌ای خاص نیست.</p>
    `;
    noorShield.querySelector("#noorBack").addEventListener("click", showHome);
    noorShield.querySelectorAll("[data-surah]").forEach(button => {
      button.addEventListener("click", () => {
        const id = button.dataset.surah;
        const title = surahs.find(item => item[0] === id)?.[1] || "قرآن";
        const targetAyah = Number(button.dataset.ayah || 0);
        if (targetAyah > 0) window.hamrahTargetAyah = { surah: id, ayah: targetAyah };
        openReader({ id, title, type: "quran" });
      });
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // لحظه آرامش مادر: تجربه‌ای اختیاری و بدون اجبار
  function showCalmMoment() {
    hideAll();
    calm.classList.remove("library-hidden");
    calm.innerHTML = `
      <button class="library-back" id="calmBack">← بازگشت به فهرست</button>
      <div class="calm-heading">
        <span class="calm-moon">☾</span>
        <h2>لحظه‌ای برای آرامش دل مادر</h2>
        <p>چند لحظه مکث؛ بدون عجله و بدون هیچ اجباری</p>
      </div>
      <div class="calm-breath-wrap">
        <div class="calm-breath" id="calmBreath" role="img" aria-label="راهنمای تنفس"><span>آرام</span></div>
      </div>
      <p class="calm-guidance" id="calmGuidance" role="status" aria-live="polite">اگر راحتی، دم آرام و بی‌فشار بگیر؛ سپس به‌آرامی بازدم کن. نفس را حبس نکن.</p>
      <button class="calm-start" id="calmStart" type="button">شروع تنفس آرام</button>
      <div class="calm-dhikr">
        <span>ذکر آرام این لحظه</span>
        <strong>یا رَحمان، یا رَحیم</strong>
        <p>به نام خداوند مهربان</p>
      </div>
      <p class="calm-note">این تمرین اختیاری است. هر زمان احساس ناراحتی کردی، به تنفس طبیعی خود برگرد و تمرین را متوقف کن.</p>
    `;

    calm.querySelector("#calmBack").addEventListener("click", showHome);
    const start = calm.querySelector("#calmStart");
    const breath = calm.querySelector("#calmBreath");
    const guidance = calm.querySelector("#calmGuidance");
    let running = false;
    let phaseTimer = null;
    let phase = 0;
    const phases = [
      { label: "دم آرام", help: "به‌آرامی و فقط تا جایی که راحتی دم بگیر." },
      { label: "بازدم آرام", help: "بدون فشار، به‌آرامی بازدم کن." }
    ];
    function stopBreathing() {
      running = false;
      window.clearInterval(phaseTimer);
      breath.classList.remove("breathing-active");
      breath.querySelector("span").textContent = "آرام";
      start.textContent = "شروع تنفس آرام";
      guidance.textContent = "هر وقت آماده بودی، می‌توانی دوباره شروع کنی؛ نفس طبیعی و راحت کافی است.";
      if (stopCalmSession === stopBreathing) stopCalmSession = null;
    }
    stopCalmSession = stopBreathing;
    start.addEventListener("click", () => {
      if (running) { stopBreathing(); return; }
      running = true;
      phase = 0;
      breath.classList.add("breathing-active");
      start.textContent = "توقف تمرین";
      const updatePhase = () => {
        breath.querySelector("span").textContent = phases[phase].label;
        guidance.textContent = phases[phase].help;
        phase = (phase + 1) % phases.length;
      };
      updatePhase();
      phaseTimer = window.setInterval(updatePhase, 4000);
    });
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  // صفحه فهرست
  function renderList(items) {
    hideAll();
    list.classList.remove("library-hidden");

    list.innerHTML = `
      <button type="button" class="library-back" id="listBack" aria-label="بازگشت به خانه">
        ← بازگشت
      </button>

      <div class="library-heading">
        <h2>${categoryTitles[currentCategory] || "فهرست"}</h2>
        <p>مورد دلخواه را انتخاب کن</p>
      </div>

      <input
        id="librarySearch"
        class="library-search"
        placeholder="جست‌وجو در فهرست..."
        aria-label="جست‌وجو در فهرست..."
      >

      <div class="library-list" id="libraryItems"></div>
    `;

    list.querySelector("#listBack")
      .addEventListener("click", showHome);

    const listHeading = list.querySelector("h2");
    if (listHeading) {
      listHeading.setAttribute("tabindex", "-1");
      listHeading.focus({ preventScroll: true });
    }

    const container = list.querySelector("#libraryItems");

    function filterItems(query) {
      const normalized = query.toLocaleLowerCase();
      if (!normalized) return items;
      return items.filter(item => {
        const candidates = [
          item.title,
          window.translateAppText ? window.translateAppText(item.title, "fa") : item.title,
          window.translateAppText ? window.translateAppText(item.title, "en") : item.title,
          item.stateText || "",
          window.translateAppText && item.stateText
            ? window.translateAppText(item.stateText, "en")
            : ""
        ];
        return candidates.join(" ").toLocaleLowerCase().includes(normalized);
      });
    }

    function draw(filtered) {
      container.replaceChildren();

      filtered.forEach((item, index) => {
        const button = document.createElement("button");
        button.className = "library-item" + (item.available === false ? " unavailable" : "");
        if (item.available === false) button.disabled = true;

        const number = document.createElement("span");
        number.className = "library-number";
        number.dataset.numberValue = String(index + 1);
        number.textContent = new Intl.NumberFormat(document.documentElement.lang === "en" ? "en-US" : "fa-IR").format(index + 1);

        const title = document.createElement("strong");
        title.textContent = item.title;

        const titleWrap = document.createElement("span");
        titleWrap.style.flex = "1";
        titleWrap.appendChild(title);

        if (item.stateText || item.available === false) {
          const state = document.createElement("small");
          state.className = "item-state";
          state.textContent = item.stateText || "این بخش هنوز آماده نیست";
          titleWrap.appendChild(state);
        }

        const arrow = document.createElement("span");
        arrow.className = "library-arrow";
        arrow.textContent = item.available === false ? "…" : "›";

        button.append(number, titleWrap, arrow);

        if (item.available !== false) {
          button.addEventListener("click", () => {
            openReader(item);
          });
        }

        container.appendChild(button);
      });

      if (!filtered.length) {
        const emptyMessage = document.createElement("p");
        emptyMessage.setAttribute("role", "status");
        emptyMessage.setAttribute("aria-live", "polite");
        emptyMessage.textContent = "موردی در این فهرست وجود ندارد.";
        container.appendChild(emptyMessage);
      }
    }

    const searchInput = list.querySelector("#librarySearch");
    searchInput.value = currentSearchQuery;
    draw(filterItems(currentSearchQuery));

    searchInput.addEventListener("input", event => {
      currentSearchQuery = event.target.value.trim();
      draw(filterItems(currentSearchQuery));
    });

    window.scrollTo(0, 0);
  }

  // دکمه بازگشت
  function addBackButton(section, callback) {
    section.querySelectorAll(".library-generated-back")
      .forEach(button => button.remove());

    const button = document.createElement("button");
    button.type = "button";
    button.className = "library-back library-generated-back";
    button.setAttribute("aria-label", "بازگشت به فهرست قبلی");
    button.textContent = "← بازگشت به فهرست";

    button.addEventListener("click", callback);

    section.prepend(button);

    // پس از ورود به صفحه‌های فرعی، عنوان صفحه به صفحه‌خوان و صفحه‌کلید معرفی شود.
    const heading = section.querySelector("h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  // باز کردن متن و پخش‌کننده
  function openReader(item) {
    hideAll();

    if (item.type === "quran") {
      quran.classList.remove("library-hidden");

      if (surahSelect) {
        surahSelect.value = item.id;
        surahSelect.dispatchEvent(
          new Event("change", { bubbles: true })
        );
      }

      addBackButton(quran, () => renderList(currentItems));
      quran.setAttribute("tabindex", "-1");
      quran.focus({ preventScroll: true });

    } else {
      duas.classList.remove("library-hidden");

      if (duaSelect) {
        duaSelect.value = item.id;
        duaSelect.dispatchEvent(
          new Event("change", { bubbles: true })
        );
      }

      addBackButton(duas, () => renderList(currentItems));
      duas.setAttribute("tabindex", "-1");
      duas.focus({ preventScroll: true });
    }

    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  // دکمه‌های پایین صفحه
  document.getElementById("libraryHomeBtn")
    .addEventListener("click", showHome);

  document.getElementById("libraryQuranBtn")
    .addEventListener("click", () => openCategory("quran"));

  document.getElementById("libraryDuaBtn")
    .addEventListener("click", () => openCategory("duas"));

  document.getElementById("libraryMonthsBtn")
    .addEventListener("click", () => openCategory("months"));

  document.getElementById("libraryDiaryBtn")
    .addEventListener("click", () => {
      hideAll();
      setBottomActive("libraryDiaryBtn");
      if (motherDiary) {
        motherDiary.classList.remove("library-hidden");
        addBackButton(motherDiary, showHome);
        motherDiary.setAttribute("tabindex", "-1");
        motherDiary.focus({ preventScroll: true });
      }
      window.scrollTo(0, 0);
    });

  // شروع برنامه
  showHome();

})();
