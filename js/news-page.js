applyMobileNewsBackgroundFix();
ensureSiteSkinManager();
function applyMobileNewsBackgroundFix() {
  if (document.body.classList.contains("bf-layout") || !window.matchMedia("(max-width: 760px)").matches) return;
  const s = document.createElement("style");
  s.id = "bf-news-mobile-background-fix";
  s.textContent = `@media (max-width:760px){html body.page-news.site-skin-1win,html body.page-news.site-skin-1win.site-skin-managed{padding-top:10px!important;background:linear-gradient(180deg,#07111d 0%,#020b13 100%)!important}.page-news .skin-click{display:none!important;pointer-events:none!important}}`;
  document.head.appendChild(s);
  document
    .querySelectorAll(
      ".skin-click,.skin-click-top,.skin-click-left,.skin-click-right",
    )
    .forEach((e) => e.remove());
}
function ensureSiteSkinManager() {
  const a = document.querySelector(
    'script[src="https://media.getads.online/js/code.min.js"]',
  );
  if (a && !a.id) a.id = "bf-adserver-script";
  if (
    document.querySelector(
      'script[src^="/js/site-skin-manager.js"],script[src^="js/site-skin-manager.js"]',
    )
  )
    return;
  const s = document.createElement("script");
  s.src = "/js/site-skin-manager.js?v=25";
  s.defer = true;
  document.head.appendChild(s);
}
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-news");
  updateNewsPageLabels();
  loadCachedNews();
});
function updateNewsPageLabels() {
  document.title = "World Sports News | Betforecast.ai";
  const k = document.querySelector(".news-title-strip span"),
    t = document.querySelector(".news-title-strip h1");
  if (k) k.textContent = "World Sports News · 19 Dec 2026";
  if (t) t.textContent = "Match-impacting football news · verified updates";
  const heads = document.querySelectorAll(".news-sidebar-v2 .panel-head h2");
  if (heads[0]) heads[0].textContent = "Top Categories";
  if (heads[1]) heads[1].textContent = "Trending Now";
  if (heads[2]) heads[2].textContent = "News Focus";
  const c = document.querySelector(".league-list");
  if (c)
    c.innerHTML = `<a class="sidebar-link-card" href="news.html#football">Football</a><a class="sidebar-link-card" href="news.html#tennis">Tennis</a><a class="sidebar-link-card" href="news.html#cycling">Cycling</a><a class="sidebar-link-card" href="news.html#f1">Formula 1</a><a class="sidebar-link-card" href="news.html#transfers">Transfers</a><a class="sidebar-link-card" href="news.html#ai-sports">AI Sports</a>`;
  const tr = document.querySelector(".trending-list");
  if (tr) tr.innerHTML = `<a class="sidebar-link-card" href="match.html?id=liverpool-tottenham-dec19">Liverpool–Tottenham · 19:30 EET</a><a class="sidebar-link-card" href="match.html?id=leipzig-dortmund-dec19">Leipzig–Dortmund · 19:30 EET</a><a class="sidebar-link-card" href="ai-insights.html#preview-liverpool-tottenham">Two original match previews</a><a class="sidebar-link-card" href="results.html">Lazio score six · Inter score five</a><a class="sidebar-link-card" href="standings.html">Premier League table checked</a>`;
  const f = document.querySelector(".news-focus-box");
  if (f)
    f.innerHTML = `<strong>Availability shapes Saturday’s biggest matches</strong><p>Van Dijk is doubtful and Gravenberch is out for Liverpool; Spurs regain Van Hecke and Tonali. Dortmund travel without suspended Nmecha, while Sabitzer returns. These changes directly affect pressing, build-up and midfield control.</p>`;
}
async function loadCachedNews() {
  const f = document.getElementById("featured-story"),
    n = document.getElementById("news-list");
  if (!f || !n) return;
  f.innerHTML = `<div class="news-loading">Loading featured story...</div>`;
  n.innerHTML = `<div class="news-loading">Loading cached world sports news...</div>`;
  try {
    const r = await fetch(`/data/news.json?v=${Date.now()}`, {
      cache: "no-store",
    });
    if (!r.ok) throw new Error(`news.json failed: ${r.status}`);
    const x = await r.json();
    if (!Array.isArray(x) || !x.length)
      throw new Error("news.json is empty or invalid");
    const a = dedupeNews(x)
      .filter((i) => i && i.title)
      .slice(0, 30);
    f.innerHTML = renderFeaturedStory(a[0]);
    const rest = a.slice(1);
    n.innerHTML = rest.length
      ? rest.map((i, j) => renderNewsCard(i, j)).join("")
      : `<div class="news-error">Only one story is available right now.</div>`;
  } catch (e) {
    console.error("Cached news error:", e);
    f.innerHTML = `<div class="news-error">Failed to load featured story.</div>`;
    n.innerHTML = `<div class="news-error">Failed to load cached news.</div>`;
  }
}
function renderFeaturedStory(a) {
  const t = a.title || "Untitled story",
    i = a.image || getKeywordFallbackImage(t, 0),
    d = formatArticleAge(a.date),
    x = truncateText(a.excerpt || firstContentParagraph(a), 220),
    h = getArticleHref(a);
  return `<a class="featured-story-card" href="${escapeHtml(h)}"${getLinkAttrs(h)}><div class="featured-story-card__image"><img src="${escapeHtml(i)}" alt="${escapeHtml(t)}" loading="lazy" onerror="this.onerror=null;this.src='assets/news/default-1.jpg';"></div><div class="featured-story-card__content"><div class="featured-story-card__meta">${escapeHtml(a.category || "World Sport")} • ${escapeHtml(d)}</div><h3 class="featured-story-card__title">${escapeHtml(t)}</h3><p class="featured-story-card__excerpt">${escapeHtml(x)}</p></div></a>`;
}
function renderNewsCard(a, j = 0) {
  const t = a.title || "Untitled story",
    i = a.image || getKeywordFallbackImage(t, j),
    d = formatArticleAge(a.date),
    x = truncateText(a.excerpt || firstContentParagraph(a), 140),
    h = getArticleHref(a);
  return `<a class="news-card-v2" href="${escapeHtml(h)}"${getLinkAttrs(h)}><div class="news-card-v2__image"><img src="${escapeHtml(i)}" alt="${escapeHtml(t)}" loading="lazy" onerror="this.onerror=null;this.src='assets/news/default-1.jpg';"></div><div class="news-card-v2__content"><div class="news-card-v2__meta">${escapeHtml(a.category || "World Sport")} • ${escapeHtml(d)}</div><h3 class="news-card-v2__title">${escapeHtml(t)}</h3><p class="news-card-v2__excerpt">${escapeHtml(x)}</p></div></a>`;
}
function formatArticleAge(value) {
  const published = new Date(value);
  if (!value || Number.isNaN(published.getTime())) return "Latest update";
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(value))) return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Tallinn" }).format(published);
  const diff = Math.max(0, Date.now() - published.getTime());
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Tallinn" }).format(published);
}
function dedupeNews(items = []) {
  const s = new Set();
  return items.filter((i) => {
    const t = String(i.title || "")
        .toLowerCase()
        .replace(/[^a-z0-9а-яё]+/gi, "-"),
      u = String(i.sourceUrl || i.url || "")
        .toLowerCase()
        .replace(/[?#].*$/, "");
    const k = u || t;
    if (!k || s.has(k)) return false;
    s.add(k);
    return true;
  });
}
function getArticleHref(a) {
  return (
    a.sourceUrl || a.url || `article.html?id=${encodeURIComponent(a.id || "")}`
  );
}
function getLinkAttrs(h = "") {
  return /^https?:\/\//i.test(h)
    ? ` target="_blank" rel="noopener noreferrer"`
    : "";
}
function firstContentParagraph(a) {
  return Array.isArray(a.content) && a.content.length ? a.content[0] || "" : "";
}
function getKeywordFallbackImage(t = "", i = 0) {
  const x = t.toLowerCase();
  if (x.includes("arsenal")) return "assets/news/arsenal.jpg";
  if (x.includes("chelsea")) return "assets/news/chelsea.jpg";
  if (x.includes("liverpool")) return "assets/news/liverpool.jpg";
  if (x.includes("transfer") || x.includes("sign") || x.includes("deal"))
    return "assets/news/transfer.jpg";
  if (x.includes("injury") || x.includes("injured") || x.includes("fitness"))
    return "assets/news/injury.jpg";
  const d = [
    "assets/news/default-1.jpg",
    "assets/news/default-2.jpg",
    "assets/news/default-3.jpg",
    "assets/news/default-4.jpg",
  ];
  return d[i % d.length];
}
function escapeHtml(v = "") {
  const d = document.createElement("div");
  d.textContent = String(v);
  return d.innerHTML;
}
function truncateText(t = "", m = 140) {
  const c = String(t).trim();
  return c.length <= m ? c : c.slice(0, m).trim() + "...";
}
