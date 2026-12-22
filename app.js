
const anime = [
  {
    id: 1,
    title: "المحقق كونان",
    genre: "غموض",
    year: "1996",
    emoji: "🔍",
    episodes: "أكثر من 1000 حلقة",
    desc: "طالب عبقري في حل الجرائم يعود إلى هيئة طفل، ويواصل البحث عن الحقيقة وكشف أسرار المنظمة السوداء."
  },
  {
    id: 2,
    title: "هايكيو!!",
    genre: "رياضة",
    year: "2014",
    emoji: "🏐",
    episodes: "عدة مواسم",
    desc: "رحلة فريق مدرسي في عالم الكرة الطائرة، مليئة بالتحديات والعمل الجماعي."
  },
  {
    id: 3,
    title: "قاتل الشياطين",
    genre: "مغامرة",
    year: "2019",
    emoji: "⚔️",
    episodes: "عدة مواسم",
    desc: "رحلة تانجيرو في عالم مليء بالتحديات، بحثاً عن حل لإنقاذ أخته."
  },
  {
    id: 4,
    title: "فروتس باسكت",
    genre: "دراما",
    year: "2019",
    emoji: "🍙",
    episodes: "3 مواسم",
    desc: "قصة مؤثرة عن الصداقة والعائلة وأسرار عائلة سوما."
  },
  {
    id: 5,
    title: "اسمك",
    genre: "خيال",
    year: "2016",
    emoji: "🌠",
    episodes: "فيلم",
    desc: "قصة خيالية عن شخصين يرتبطان بطريقة غامضة رغم المسافة بينهما."
  },
  {
    id: 6,
    title: "ديث نوت",
    genre: "غموض",
    year: "2006",
    emoji: "📓",
    episodes: "37 حلقة",
    desc: "مواجهة ذهنية مليئة بالغموض والأسرار والقرارات المعقدة."
  },
  {
    id: 7,
    title: "سايكي ك",
    genre: "خيال",
    year: "2016",
    emoji: "🧠",
    episodes: "عدة مواسم",
    desc: "مواقف كوميدية لطالب يمتلك قدرات خارقة ويحاول عيش حياة عادية."
  },
  {
    id: 8,
    title: "كايغورو",
    genre: "دراما",
    year: "2017",
    emoji: "🎴",
    episodes: "موسمان",
    desc: "حياة مدرسية تدور حول ألعاب المنافسة والمخاطرة."
  }
];

const favs = new Set(
  JSON.parse(localStorage.getItem("lojain-favs") || "[]")
);

const grid = document.getElementById("animeGrid");
const favGrid = document.getElementById("favoriteGrid");

const modal = document.createElement("div");
modal.id = "animeModal";
modal.className = "anime-modal";
modal.hidden = true;
modal.innerHTML = `
  <div class="modal-content">
    <button class="modal-close" aria-label="إغلاق">✕</button>
    <div class="modal-poster"></div>
    <div class="modal-info"></div>
  </div>
`;
document.body.appendChild(modal);

const extraStyle = document.createElement("style");
extraStyle.textContent = `
.anime-modal {
  position:fixed; inset:0; z-index:20;
  background:#080510eF; display:grid;
  place-items:center; padding:18px;
}
.anime-modal[hidden] { display:none; }
.modal-content {
  position:relative; width:min(520px,100%);
  max-height:85vh; overflow:auto;
  background:#211631; border:1px solid #c8b5ff55;
  border-radius:20px; padding:20px;
}
.modal-close {
  position:absolute; top:12px; left:12px;
  background:#493052; color:white; border:0;
  border-radius:9px; padding:9px 12px;
  cursor:pointer;
}
.modal-poster {
  min-height:150px; display:grid; place-items:center;
  font-size:75px; border-radius:15px;
  background:linear-gradient(135deg,#70436e,#302047);
}
.modal-info h2 { color:#f3a7d2; }
.modal-info p { color:#c2b5ce; line-height:2; }
.modal-info .meta { display:block; margin:10px 0; }
.card { position:relative; }
.poster { position:relative; }
.card .fav { cursor:pointer; }
`;
document.head.appendChild(extraStyle);

function card(a) {
  return `
    <article class="card">
      <div class="poster">${a.emoji}</div>
      <div class="card-body">
        <h3>${a.title}</h3>
        <span class="meta">${a.genre} · ${a.year}</span>
        <p>${a.desc}</p>
        <button class="fav" data-id="${a.id}">
          ${favs.has(a.id) ? "★ في المفضلة" : "☆ أضيفي للمفضلة"}
        </button>
        <button class="fav details" data-details="${a.id}">
          عرض التفاصيل
        </button>
      </div>
    </article>
  `;
}

function render() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const g = document.getElementById("genre").value;

  const filtered = anime.filter(a =>
    (a.title.toLowerCase().includes(q) || a.genre.includes(q)) &&
    (!g || a.genre === g)
  );

  grid.innerHTML = filtered.map(card).join("") ||
    '<p class="empty">لا توجد نتائج مطابقة.</p>';

  document.getElementById("resultCount").textContent =
    `${filtered.length} أعمال`;

  const favorites = anime.filter(a => favs.has(a.id));
  favGrid.innerHTML = favorites.map(card).join("");

  document.getElementById("emptyFav").hidden = favorites.length > 0;
}

function showDetails(id) {
  const a = anime.find(item => item.id === id);
  if (!a) return;

  modal.querySelector(".modal-poster").textContent = a.emoji;
  modal.querySelector(".modal-info").innerHTML = `
    <h2>${a.title}</h2>
    <span class="meta">التصنيف: ${a.genre} · سنة الإصدار: ${a.year}</span>
    <p>${a.desc}</p>
    <p>عدد الحلقات أو المواسم: ${a.episodes}</p>
    <p>هذه بطاقة تعريفية أولية ضمن موسوعة أوتاكو لجين.</p>
  `;
  modal.hidden = false;
}

document.addEventListener("click", e => {
  const favoriteButton = e.target.closest(".fav[data-id]");
  const detailsButton = e.target.closest("[data-details]");

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.id);
    favs.has(id) ? favs.delete(id) : favs.add(id);

    localStorage.setItem("lojain-favs", JSON.stringify([...favs]));
    render();
  }

  if (detailsButton) {
    showDetails(Number(detailsButton.dataset.details));
  }
});

modal.querySelector(".modal-close").addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", e => {
  if (e.target === modal) modal.hidden = true;
});

document.getElementById("search").addEventListener("input", render);
document.getElementById("genre").addEventListener("change", render);

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

render();
const anime = [
  {
    id: 1,
    title: "المحقق كونان",
    genre: "غموض",
    year: "1996",
    emoji: "🔍",
    episodes: "أكثر من 1000 حلقة",
    desc: "طالب عبقري في حل الجرائم يعود إلى هيئة طفل، ويواصل البحث عن الحقيقة وكشف أسرار المنظمة السوداء."
  },
  {
    id: 2,
    title: "هايكيو!!",
    genre: "رياضة",
    year: "2014",
    emoji: "🏐",
    episodes: "عدة مواسم",
    desc: "رحلة فريق مدرسي في عالم الكرة الطائرة، مليئة بالتحديات والعمل الجماعي."
  },
  {
    id: 3,
    title: "قاتل الشياطين",
    genre: "مغامرة",
    year: "2019",
    emoji: "⚔️",
    episodes: "عدة مواسم",
    desc: "رحلة تانجيرو في عالم مليء بالتحديات، بحثاً عن حل لإنقاذ أخته."
  },
  {
    id: 4,
    title: "فروتس باسكت",
    genre: "دراما",
    year: "2019",
    emoji: "🍙",
    episodes: "3 مواسم",
    desc: "قصة مؤثرة عن الصداقة والعائلة وأسرار عائلة سوما."
  },
  {
    id: 5,
    title: "اسمك",
    genre: "خيال",
    year: "2016",
    emoji: "🌠",
    episodes: "فيلم",
    desc: "قصة خيالية عن شخصين يرتبطان بطريقة غامضة رغم المسافة بينهما."
  },
  {
    id: 6,
    title: "ديث نوت",
    genre: "غموض",
    year: "2006",
    emoji: "📓",
    episodes: "37 حلقة",
    desc: "مواجهة ذهنية مليئة بالغموض والأسرار والقرارات المعقدة."
  },
  {
    id: 7,
    title: "سايكي ك",
    genre: "خيال",
    year: "2016",
    emoji: "🧠",
    episodes: "عدة مواسم",
    desc: "مواقف كوميدية لطالب يمتلك قدرات خارقة ويحاول عيش حياة عادية."
  },
  {
    id: 8,
    title: "كايغورو",
    genre: "دراما",
    year: "2017",
    emoji: "🎴",
    episodes: "موسمان",
    desc: "حياة مدرسية تدور حول ألعاب المنافسة والمخاطرة."
  }
];

const favs = new Set(
  JSON.parse(localStorage.getItem("lojain-favs") || "[]")
);

const grid = document.getElementById("animeGrid");
const favGrid = document.getElementById("favoriteGrid");

const modal = document.createElement("div");
modal.id = "animeModal";
modal.className = "anime-modal";
modal.hidden = true;
modal.innerHTML = `
  <div class="modal-content">
    <button class="modal-close" aria-label="إغلاق">✕</button>
    <div class="modal-poster"></div>
    <div class="modal-info"></div>
  </div>
`;
document.body.appendChild(modal);

const extraStyle = document.createElement("style");
extraStyle.textContent = `
.anime-modal {
  position:fixed; inset:0; z-index:20;
  background:#080510eF; display:grid;
  place-items:center; padding:18px;
}
.anime-modal[hidden] { display:none; }
.modal-content {
  position:relative; width:min(520px,100%);
  max-height:85vh; overflow:auto;
  background:#211631; border:1px solid #c8b5ff55;
  border-radius:20px; padding:20px;
}
.modal-close {
  position:absolute; top:12px; left:12px;
  background:#493052; color:white; border:0;
  border-radius:9px; padding:9px 12px;
  cursor:pointer;
}
.modal-poster {
  min-height:150px; display:grid; place-items:center;
  font-size:75px; border-radius:15px;
  background:linear-gradient(135deg,#70436e,#302047);
}
.modal-info h2 { color:#f3a7d2; }
.modal-info p { color:#c2b5ce; line-height:2; }
.modal-info .meta { display:block; margin:10px 0; }
.card { position:relative; }
.poster { position:relative; }
.card .fav { cursor:pointer; }
`;
document.head.appendChild(extraStyle);

function card(a) {
  return `
    <article class="card">
      <div class="poster">${a.emoji}</div>
      <div class="card-body">
        <h3>${a.title}</h3>
        <span class="meta">${a.genre} · ${a.year}</span>
        <p>${a.desc}</p>
        <button class="fav" data-id="${a.id}">
          ${favs.has(a.id) ? "★ في المفضلة" : "☆ أضيفي للمفضلة"}
        </button>
        <button class="fav details" data-details="${a.id}">
          عرض التفاصيل
        </button>
      </div>
    </article>
  `;
}

function render() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const g = document.getElementById("genre").value;

  const filtered = anime.filter(a =>
    (a.title.toLowerCase().includes(q) || a.genre.includes(q)) &&
    (!g || a.genre === g)
  );

  grid.innerHTML = filtered.map(card).join("") ||
    '<p class="empty">لا توجد نتائج مطابقة.</p>';

  document.getElementById("resultCount").textContent =
    `${filtered.length} أعمال`;

  const favorites = anime.filter(a => favs.has(a.id));
  favGrid.innerHTML = favorites.map(card).join("");

  document.getElementById("emptyFav").hidden = favorites.length > 0;
}

function showDetails(id) {
  const a = anime.find(item => item.id === id);
  if (!a) return;

  modal.querySelector(".modal-poster").textContent = a.emoji;
  modal.querySelector(".modal-info").innerHTML = `
    <h2>${a.title}</h2>
    <span class="meta">التصنيف: ${a.genre} · سنة الإصدار: ${a.year}</span>
    <p>${a.desc}</p>
    <p>عدد الحلقات أو المواسم: ${a.episodes}</p>
    <p>هذه بطاقة تعريفية أولية ضمن موسوعة أوتاكو لجين.</p>
  `;
  modal.hidden = false;
}

document.addEventListener("click", e => {
  const favoriteButton = e.target.closest(".fav[data-id]");
  const detailsButton = e.target.closest("[data-details]");

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.id);
    favs.has(id) ? favs.delete(id) : favs.add(id);

    localStorage.setItem("lojain-favs", JSON.stringify([...favs]));
    render();
  }

  if (detailsButton) {
    showDetails(Number(detailsButton.dataset.details));
  }
});

modal.querySelector(".modal-close").addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", e => {
  if (e.target === modal) modal.hidden = true;
});

document.getElementById("search").addEventListener("input", render);
document.getElementById("genre").addEventListener("change", render);

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

render();
