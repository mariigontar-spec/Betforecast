ensureSiteSkinManager();
function ensureSiteSkinManager(){if(document.querySelector('script[src^="/js/site-skin-manager.js"], script[src^="js/site-skin-manager.js"]'))return;const s=document.createElement("script");s.src="/js/site-skin-manager.js?v=38";s.defer=true;document.head.appendChild(s)}
const insightsMatches=[
  {
    "league": "Serie A",
    "match": "Lazio vs Roma",
    "summary": "Official Matchday 15 fixture at 12:30 EET on 13 December. No score, odds or probability is inferred.",
    "tip": "Featured",
    "score": "12:30 EET"
  },
  {
    "league": "Premier League",
    "match": "Arsenal vs Bournemouth",
    "summary": "Verified fixture at 16:00 EET on 13 December.",
    "tip": "Upcoming",
    "score": "16:00 EET"
  },
  {
    "league": "Premier League",
    "match": "Manchester City 3-3 Chelsea",
    "summary": "Verified final score from 12 December.",
    "tip": "Final",
    "score": "3-3"
  },
  {
    "league": "La Liga",
    "match": "Málaga 0-6 Barcelona",
    "summary": "Verified final score from 12 December.",
    "tip": "Final",
    "score": "0-6"
  },
  {
    "league": "Premier League",
    "match": "Matchweek 15 table",
    "summary": "Four Saturday results added; Arsenal lead on 31 points.",
    "tip": "Checked",
    "score": "13 Dec"
  }
]
function updateStaticInsightBlocks(){document.title="AI Sports Insights | Betforecast.ai";const set=(q,v)=>{const e=document.querySelector(q);if(e)e.textContent=v};set(".insights-hero-left .hero-badge","AI Sports Insights · 12 Dec 2026");set(".insights-hero-left h1","Verified schedule context, without invented probabilities");set(".insights-hero-left p","The insight layer separates confirmed fixtures and final scores from forecasts. Missing metrics stay unavailable rather than being guessed.");set(".insights-hero-card h3","Lazio vs Roma");set(".insights-hero-card .ai-text","Official Serie A fixture · 13 December · 12:30 EET.");set(".insights-hero-card .mini-label","Next featured match");set(".insights-hero-card .mini-tag","Verified");set("#featured-insight .panel-head h2","Featured verified match context");set(".featured-main-card .insight-kicker","Premier League · Matchweek 15");set(".featured-main-card h3","Lazio vs Roma");set(".featured-main-card .featured-meta","13 December 2026 · 12:30 EET");set(".confidence-pill","Verified");set(".insight-summary h4","What is confirmed");set(".insight-summary p","The date, competition and kick-off are confirmed by Lega Serie A. No unverified probability, score forecast, odds or performance metric is shown.");[".insights-hero-card .probabilities",".insights-hero-card .probability-bar",".featured-prob-grid",".featured-long-bar"].forEach(q=>{const e=document.querySelector(q);if(e)e.style.display="none"});const tags=document.querySelector(".factor-tags");if(tags)tags.innerHTML="<span>Official Serie A fixture</span><span>12:30 EET</span><span>No invented odds</span><span>No guessed metrics</span>";const stats=document.querySelectorAll(".mini-stat-card"),vals=[["Status","Upcoming"],["Kick-off","12:30 EET"],["Source","Lega Serie A"]];stats.forEach((card,i)=>{if(!vals[i])return;const a=card.querySelector("span"),b=card.querySelector("strong");if(a)a.textContent=vals[i][0];if(b)b.textContent=vals[i][1]})}
document.addEventListener("DOMContentLoaded",()=>{updateStaticInsightBlocks();const c=document.getElementById("insights-cards");if(!c)return;c.innerHTML="";insightsMatches.forEach(item=>{const card=document.createElement("article");card.className="insight-card";card.innerHTML=`<div class="insight-card-cover"></div><div class="insight-card-body"><div class="league">${item.league}</div><h3>${item.match}</h3><p>${item.summary}</p><div class="insight-card-bottom"><span class="insight-small-pill">${item.tip}</span><span class="insight-small-score">${item.score}</span></div></div>`;c.appendChild(card)})});
