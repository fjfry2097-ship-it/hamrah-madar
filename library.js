
(() => {
  const main = document.querySelector("main");
  const quran = document.getElementById("quran");
  const duas = document.getElementById("duas");
  const cheleh = document.getElementById("cheleh");
  const months = document.getElementById("months");

  if (!main || !quran || !duas) return;

  const surahSelect = document.getElementById("surahSelect");
  const duaSelect = document.getElementById("duaSelect");

  const surahs = [
    ["1", "سوره حمد"],
    ["2", "سوره بقره"],
    ["3", "سوره آل‌عمران"],
    ["12", "سوره یوسف"],
    ["19", "سوره مریم"],
    ["21", "سوره انبیاء"],
    ["31", "سوره لقمان"],
    ["36", "سوره یس"],
    ["48", "سوره فتح"],
    ["49", "سوره حجرات"],
    ["55", "سوره الرحمن"],
    ["56", "سوره واقعه"],
    ["62", "سوره جمعه"],
    ["67", "سوره ملک"],
    ["76", "سوره انسان"],
    ["94", "سوره انشراح"],
    ["95", "سوره تین"],
    ["97", "سوره قدر"],
    ["110", "سوره نصر"],
    ["112", "سوره توحید"]
  ];

  const style = document.createElement("style");

  style.textContent = `
    .main-nav { display:none !important; }

    .library-screen {
      background:#fbfaf6;
      min-height:65vh;
      padding:15px 0;
    }

    .library-heading {
      text-align:center;
      color:#315342;
      margin:10px 0 20px;
    }

    .library-heading h2 {
      font-size:20px;
      margin:5px;
    }

    .library-grid {
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }

    .library-card {
      background:white;
      border:1px solid #e4e9e4;
      border-radius:17px;
      min-height:125px;
      padding:17px 10px;
      color:#315342;
      font-family:inherit;
      cursor:pointer;
      text-align:center;
      box-shadow:0 2px 6px #00000009;
    }

    .library-card .symbol {
      display:block;
      font-size:30px;
      margin-bottom:8px;
      color:#557b68;
    }

    .library-card strong {
      display:block;
      font-size:14px;
    }

    .library-card small {
      color:#758078;
      font-size:11px;
    }

    .library-list {
      display:grid;
      gap:9px;
    }

    .library-item {
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      background:white;
      border:1px solid #e4e9e4;
      border-radius:13px;
      padding:13px;
      color:#29352f;
      font-family:inherit;
      text-align:right;
      cursor:pointer;
      width:100%;
    }

    .library-item:active,
    .library-card:active {
      background:#edf4ef;
    }

    .library-number {
      color:#557b68;
      font-size:12px;
      min-width:25px;
    }

    .library-arrow {
      color:#557b68;
      font-size:18px;
    }

    .library-back {
      border:0;
      background:#edf4ef;
      color:#315342;
      border-radius:20px;
      padding:9px 16px;
      font-family:inherit;
      margin-bottom:15px;
      cursor:pointer;
    }

    .library-search {
      width:100%;
      padding:12px;
      border:1px solid #e4e9e4;
      border-radius:12px;
      font-family:inherit;
      margin-bottom:13px;
      background:white;
    }

    .library-bottom {
      position:fixed;
      bottom:0;
      right:0;
      left:0;
      z-index:20;
      background:white;
      border-top:1px solid #e4e9e4;
      display:flex;
      justify-content:space-around;
      padding:10px 5px calc(10px + env(safe-area-inset-bottom));
    }

    .library-bottom button {
      border:0;
      background:#edf4ef;
      color:#315342;
      border-radius:22px;
      padding:8px 13px;
      font-family:inherit;
      font-size:12px;
    }

    .library-hidden {
      display:none !important;
    }
  `;

  document.head.appendChild(style);

  const home = document.createElement("section");
  home.className = "library-screen section";
  home.id = "libraryHome";

  const list = document.createElement("section");
  list.className = "library-screen section library-hidden";
  list.id = "libraryList";

  main.prepend(list);
  main.prepend(home);

  const bottom = document.createElement("nav");
  bottom.className = "library-bottom";

  bottom.innerHTML = `
    <button id="libraryHomeBtn">⌂ خانه</button>
    <button id="libraryQuranBtn">۞ قرآن</button>
    <button id="libraryDuaBtn">❀ دعاها</button>
  `;

  document.body.appendChild(bottom);

  let currentCategory = "quran";
  let currentReader = null;
  let currentItems = [];

  function hideAll() {
    [home, list, quran, duas, cheleh, months].forEach(section => {
      if (section) section.classList.add("library-hidden");
    });
  }

  function showHome() {
    hideAll();
    home.classList.remove("library-hidden");
    currentReader = null;
    renderHome();
  }

  function renderHome() {
    home.innerHTML = `
      <div class="library-heading">
        <h2>همراه مادر</h2>
        <p>قرآن، دعاها و زیارت‌های دوران بارداری</p>
      </div>

      <div class="library-grid">
        <button class="library-card" data-category="quran">
          <span class="symbol">۞</span>
          <strong>فهرست سوره‌ها</strong>
          <small>متن قرآن و قرائت قاریان</small>
        </button>

        <button class="library-card" data-category="duas">
          <span class="symbol">❀</span>
          <strong>دعاهای کاربردی</strong>
          <small>متن و قرائت دعاها</small>
        </button>

        <button class="library-card" data-category="ziyarat">
          <span class="symbol">🌿</span>
          <strong>زیارت‌ها</strong>
          <small>متن و قرائت زیارت‌ها</small>
        </button>

        <button class="library-card" data-category="audio">
          <span class="symbol">♫</span>
          <strong>دعاهای صوتی</strong>
          <small>فهرست قرائت‌ها</small>
        </button>

        <button class="library-card" data-category="cheleh">
          <span class="symbol">۴۰</span>
          <strong>چله و اعمال عبادی</strong>
          <small>ثبت و پیگیری روزها</small>
        </button>

        <button class="library-card" data-category="months">
          <span class="symbol">♡</span>
          <strong>ماه‌های بارداری</strong>
          <small>همراهی در ماه‌های بارداری</small>
        </button>
      </div>
    `;

    home.querySelectorAll("[data-category]").forEach(button => {
      button.addEventListener("click", () => {
        openCategory(button.dataset.category);
      });
    });
  }

  function getDuaItems(category) {
    if (!duaSelect) return [];

    return Array.from(duaSelect.options)
      .filter(option => option.value)
      .filter(option => {
        if (category === "ziyarat") {
          return option.value === "waritha";
        }
        return true;
      })
      .map(option => ({
        id: option.value,
        title: option.textContent,
        type: "dua"
      }));
  }

  function openCategory(category) {
    currentCategory = category;

    if (category === "cheleh" || category === "months") {
      hideAll();

      const target = category === "cheleh" ? cheleh : months;

      if (target) {
        target.classList.remove("library-hidden");

        addBackButton(target, () => showHome());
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

  function renderList(items) {
    hideAll();
    list.classList.remove("library-hidden");

    const titles = {
      quran: "فهرست سوره‌ها",
      duas: "دعاهای کاربردی",
      ziyarat: "فهرست زیارت‌ها",
      audio: "دعاهای صوتی"
    };

    list.innerHTML = `
      <button class="library-back" id="listBack">← بازگشت</button>

      <div class="library-heading">
        <h2>${titles[currentCategory] || "فهرست"}</h2>
      </div>

      <input
        id="librarySearch"
        class="library-search"
        placeholder="جست‌وجو در فهرست..."
      >

      <div class="library-list" id="libraryItems"></div>
    `;

    list.querySelector("#listBack").addEventListener("click", showHome);

    const container = list.querySelector("#libraryItems");

    function draw(filtered) {
      container.replaceChildren();

      filtered.forEach((item, index) => {
        const button = document.createElement("button");
        button.className = "library-item";

        const number = document.createElement("span");
        number.className = "library-number";
        number.textContent = new Intl.NumberFormat("fa-IR").format(index + 1);

        const title = document.createElement("strong");
        title.textContent = item.title;

        const arrow = document.createElement("span");
        arrow.className = "library-arrow";
        arrow.textContent = "›";

        button.append(number, title, arrow);

        button.addEventListener("click", () => {
          openReader(item);
        });

        container.appendChild(button);
      });

      if (!filtered.length) {
        container.textContent = "موردی پیدا نشد.";
      }
    }

    draw(items);

    list.querySelector("#librarySearch").addEventListener("input", event => {
      const query = event.target.value.trim();
      draw(items.filter(item => item.title.includes(query)));
    });
  }

  function addBackButton(section, callback) {
    if (section.querySelector(".library-back")) return;

    const button = document.createElement("button");
    button.className = "library-back";
    button.textContent = "← بازگشت به فهرست";

    button.addEventListener("click", callback);

    section.prepend(button);
  }

  function openReader(item) {
    hideAll();
    currentReader = item;

    if (item.type === "quran") {
      quran.classList.remove("library-hidden");

      if (surahSelect) {
        surahSelect.value = item.id;
        surahSelect.dispatchEvent(new Event("change"));
      }

      addBackButton(quran, () => renderList(currentItems));
    } else {
      duas.classList.remove("library-hidden");

      if (duaSelect) {
        duaSelect.value = item.id;
        duaSelect.dispatchEvent(new Event("change"));
      }

      addBackButton(duas, () => renderList(currentItems));
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("libraryHomeBtn")
    .addEventListener("click", showHome);

  document.getElementById("libraryQuranBtn")
    .addEventListener("click", () => openCategory("quran"));

  document.getElementById("libraryDuaBtn")
    .addEventListener("click", () => openCategory("duas"));

  showHome();
})();
