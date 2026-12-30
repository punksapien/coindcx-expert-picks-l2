import { EXPERT_PICKS, getPickById } from "./data.js";
import { renderAnnotatedChart, renderTradePadMiniChart } from "./chart.js";

/* =========================================================
   App State & Navigation
   ========================================================= */
const state = {
  screen: "home", // "home" | "l1" | "l2" | "tradepad"
  selectedPickId: "btc",
  l1Filter: "All", // "All" | "Crypto" | "Global"
  l1HeaderMode: "banner", // "banner" (meeting update) | "hitrate" (old)
  estimatorMargin: 5000, // INR for L2 quick estimator
  activeAnnotationId: null,
  tradePadAmount: "5000",
  pnPickId: "btc",
  pnTimer: null,
  toastTimer: null
};

const viewport = document.getElementById("screenViewport");
const pnOverlay = document.getElementById("pnOverlay");
const pnCard = document.getElementById("pnCard");
const appToast = document.getElementById("appToast");
const aboutBackdrop = document.getElementById("aboutSheetBackdrop");
const aboutPanel = document.getElementById("aboutSheetPanel");
const orderBackdrop = document.getElementById("orderSheetBackdrop");
const orderPanel = document.getElementById("orderSheetPanel");

/* =========================================================
   Helpers & Icons
   ========================================================= */
const ICONS = {
  back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  search: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  bell: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  gift: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>`,
  whatsapp: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  doc: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  share: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  verified: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.7 1.8-1 3 1 3-2.7 1.8-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.7-1.8 1-3-1-3 2.7-1.8.9-3.1 3.2.3L12 2zm-1.2 13.6l5.4-5.4-1.4-1.4-4 4-1.9-1.9-1.4 1.4 3.3 3.3z"/></svg>`,
  chevronRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`
};

function showToast(msg) {
  appToast.textContent = msg;
  appToast.classList.add("show");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => appToast.classList.remove("show"), 2800);
}

function formatINR(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

function renderBottomNav(active) {
  return `
    <nav class="bottom-nav">
      <button class="bnav-item ${active === "home" ? "active" : ""}" data-nav="home">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="${active === "home" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
        <span>Home</span>
      </button>
      <button class="bnav-item" data-nav="l1">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
        <span>Invest</span>
      </button>
      <button class="bnav-item ${active === "futures" ? "active" : ""}" data-nav="tradepad" data-id="${state.selectedPickId}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
        <span>Futures</span>
      </button>
      <button class="bnav-item" data-nav="l1">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 10h8M8 14h5"/></svg>
        <span class="bnav-tag">Rs 10 FEES</span>
        <span>Options</span>
      </button>
      <button class="bnav-item" data-toast="Portfolio view is static in this prototype">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
        <span>Portfolio</span>
      </button>
    </nav>
  `;
}

/* =========================================================
   SCREEN 1: HOME (Exact CoinDCX Replica)
   ========================================================= */
function renderHomeScreen() {
  const carouselCards = EXPERT_PICKS.map((p) => {
    const isLong = p.side === "Long";
    return `
      <button class="home-pick-card" data-open-l2="${p.id}">
        <div class="home-pick-top">
          <div class="home-pick-head">
            <span class="token-icon" style="background:${p.iconBg}">${p.iconText}</span>
            <span class="home-pick-sym">${p.symbol}</span>
            <span class="side-pill ${isLong ? "long-solid" : "short-solid"}">${p.side} ${p.leverage}</span>
          </div>
          <div class="home-pick-meta">
            <span class="k">Valid till</span>
            <span class="v">${p.validTill}</span>
          </div>
          <div class="home-pick-meta">
            <span class="k">Entry</span>
            <span class="v">$${p.entryRange.split(" - ")[0]}</span>
          </div>
        </div>
        <div class="home-pick-foot">
          <strong>${p.expectedProfit}</strong>
          <span>Expected profit</span>
        </div>
      </button>
    `;
  }).join("");

  return `
    <div class="screen">
      <div class="screen-scroll">
        <header class="home-topbar">
          <button class="avatar-btn" data-toast="Profile is static in this prototype">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>
          </button>
          <div class="mode-switch">
            <span class="active">Exchange</span>
            <span>Web3</span>
          </div>
          <div class="home-top-icons">
            <button data-toast="Rewards is static in this prototype">${ICONS.gift}</button>
            <button class="icon-badge-wrap" data-trigger-pn="btc" title="Simulate Expert Pick Push Notification">
              ${ICONS.bell}
              <span class="icon-badge-dot">8</span>
            </button>
          </div>
        </header>

        <div class="home-search" data-nav="l1">
          ${ICONS.search}
          <span>Search ETH, BTC, NVDA...</span>
        </div>

        <div class="home-pnl-row">
          <span class="home-pnl-label">Today's Coins PNL</span>
          <span class="home-pnl-val">$0 (0%) ›</span>
        </div>

        <div class="quick-actions">
          <button class="qa-item" data-toast="SIP is static in this prototype">
            <div class="qa-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <span>SIP</span>
          </button>
          <button class="qa-item" data-nav="l1">
            <div class="qa-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-5"/></svg>
            </div>
            <span>Markets</span>
          </button>
          <button class="qa-item" data-nav="l1">
            <div class="qa-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
            <span>Global<br/>Futures</span>
          </button>
          <button class="qa-item" data-toast="Earn is static in this prototype">
            <div class="qa-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/></svg>
            </div>
            <span class="qa-pill">Up to 18%</span>
            <span>Earn</span>
          </button>
          <button class="qa-item" data-nav="l1">
            <div class="qa-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>
            </div>
            <span>More</span>
          </button>
        </div>

        <div class="deposit-row">
          <button class="deposit-btn" data-toast="Add INR is static in this prototype">
            <span>+ Add INR</span> <span class="muted">₹7</span>
          </button>
          <button class="deposit-btn" data-toast="Deposit Crypto is static in this prototype">
            <span>↓ Deposit Crypto</span>
          </button>
        </div>

        <div class="recap-banner" data-nav="l1">
          <div class="recap-badge">2026<br/>RECAP</div>
          <div class="recap-text">
            <h4>A year of moves. One epic recap!</h4>
            <p>Biggest to little milestones and more.</p>
          </div>
          <div class="recap-arrow">${ICONS.chevronRight}</div>
        </div>

        <!-- INTERACTABLE EXPERT PICKS SECTION -->
        <div class="section-header">
          <h2 class="section-title">Expert Picks</h2>
          <button class="section-link" data-nav="l1">View all (${EXPERT_PICKS.length}) ${ICONS.chevronRight}</button>
        </div>

        <div class="home-picks-rail">
          ${carouselCards}
        </div>

        <div class="trending-tabs">
          <div class="trending-tab-list">
            <span class="active">What's trending</span>
            <span>Movers</span>
            <span>Volume</span>
          </div>
          <span class="futures-pill">Futures ▾</span>
        </div>

        <div class="trending-row" data-open-l2="btc" style="cursor:pointer">
          <div class="trending-left">
            <span class="token-icon lg" style="background:#f7931a">₿</span>
            <div>
              <div class="trending-name">BTC <span>/ USDT • 15x</span></div>
              <div class="trending-vol">Vol 10.2B • Expert Pick Active</div>
            </div>
          </div>
          <div class="trending-right">
            <span class="trending-price">87,085.0</span>
            <span class="change-pill-red" style="background:var(--cdx-green)">+1.42%</span>
          </div>
        </div>
      </div>

      ${renderBottomNav("home")}
    </div>
  `;
}

/* =========================================================
   SCREEN 2: EXPERT PICKS L1 LISTING
   ========================================================= */
function renderL1Screen() {
  const filtered = EXPERT_PICKS.filter((p) => state.l1Filter === "All" || p.market === state.l1Filter);

  const topHeaderHtml = state.l1HeaderMode === "banner"
    ? `
      <div class="l1-banner-wrap">
        <div class="advisory-banner" data-open-l2="btc">
          <div>
            <div class="advisory-banner-eyebrow"><span class="live-dot"></span> Research Desk • Live Advisory</div>
            <h3>Thesis-backed calls with annotated charts & auto TP/SL</h3>
            <p>Tap any pick for full L2 breakdown, catalyst & 1-tap trade execution.</p>
          </div>
          <span class="advisory-banner-cta">BTC Call →</span>
        </div>
      </div>
    `
    : `
      <div class="hitrate-bar">
        <div class="hitrate-left">
          <div class="hitrate-ring"><span>63%</span></div>
          <div class="hitrate-meta">
            <div class="label">Success rate</div>
            <div class="nums">2854 / 4502 Trades</div>
            <div class="roi">5.57% <span>Avg ROI / Month</span></div>
          </div>
        </div>
        <div class="hitrate-actions">
          <button class="icon-square-btn" data-toast="Trade history log">${ICONS.doc}</button>
          <button class="icon-square-btn" data-toast="More options">⋮</button>
        </div>
      </div>
    `;

  const cardsHtml = filtered.map((p) => {
    const isLong = p.side === "Long";
    return `
      <article class="pick-card" data-open-l2="${p.id}">
        <div class="pick-card-top">
          <div>
            <div class="pick-id-row">
              <span class="token-icon" style="background:${p.iconBg}">${p.iconText}</span>
              <span class="pick-symbol">${p.symbol}</span>
              <span class="side-pill ${isLong ? "long" : "short"}">${p.side} ${p.leverage}</span>
            </div>
            <div class="pick-valid">
              Valid till <strong>${p.validTill}</strong>
              <span class="market-tag">${p.market}</span>
            </div>
          </div>
          <div class="profit-box">
            <div class="pct">${p.expectedProfit}</div>
            <div class="lbl">Expected profit</div>
          </div>
        </div>

        <div class="pick-metrics">
          <div class="pm-col">
            <div class="pm-label">Stop loss</div>
            <div class="pm-val">${p.stopLoss}</div>
          </div>
          <div class="pm-col center">
            <div class="pm-label">Entry range</div>
            <div class="pm-val">${p.entryRange}</div>
          </div>
          <div class="pm-col right">
            <div class="pm-label">Take profit</div>
            <div class="pm-val">${p.takeProfit}</div>
          </div>
        </div>

        <div class="range-track-wrap">
          <div class="range-track">
            <div class="range-entry-bar" style="left:${p.slider.entryStart}%;width:${p.slider.entryWidth}%"></div>
            <span class="range-dot sl"></span>
            <span class="range-dot tp"></span>
            <span class="range-ltp-pin ${p.ltpUp ? "up" : ""}" style="left:${p.slider.ltpPos}%"></span>
          </div>
        </div>

        <div class="pick-ltp">
          LTP <strong>${p.ltp}</strong> <span class="chg ${p.ltpUp ? "pos" : "neg"}">${p.ltpChange}</span>
        </div>

        <div class="pick-teaser">
          <span class="pick-teaser-text">💡 ${p.teaser}</span>
          <span class="pick-teaser-link">View L2 →</span>
        </div>

        <div class="pick-card-foot">
          <span class="pick-time">${p.publishedAt}</span>
          <div class="pick-actions">
            <button class="pick-icon-btn wa" data-share-pick="${p.id}" title="Share deep link">${ICONS.whatsapp}</button>
            <button class="pick-icon-btn" data-open-about="${p.id}" title="Quick About Trade">${ICONS.doc}</button>
            <button class="pick-cta-btn ${isLong ? "long" : "short"}" data-open-tradepad="${p.id}">
              ${isLong ? "Buy / Long" : "Sell / Short"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  return `
    <div class="screen">
      <header class="l1-header">
        <div class="l1-header-left">
          <button class="back-btn" data-nav="home">${ICONS.back}</button>
          <h1 class="l1-title">Markets</h1>
        </div>
        <button class="back-btn" data-trigger-pn="btc" title="Simulate Push Notification">${ICONS.search}</button>
      </header>

      <div class="markets-tabs">
        <span class="mtab">☆</span>
        <span class="mtab">Spot</span>
        <span class="mtab">Futures</span>
        <span class="mtab active">Expert Picks</span>
        <span class="mtab">Web3</span>
      </div>

      <div class="screen-scroll">
        ${topHeaderHtml}

        <div class="l1-filters">
          <div class="filter-tabs">
            <button class="filter-tab ${state.l1Filter === "All" ? "active" : ""}" data-filter="All">All (${EXPERT_PICKS.length})</button>
            <button class="filter-tab ${state.l1Filter === "Crypto" ? "active" : ""}" data-filter="Crypto">Crypto</button>
            <button class="filter-tab ${state.l1Filter === "Global" ? "active" : ""}" data-filter="Global">Global</button>
          </div>
          <span class="active-dropdown"><span class="dot"></span> Active ▾</span>
        </div>

        <div class="picks-list">
          ${cardsHtml}
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   SCREEN 3: NEW L2 EXPERT PICK DETAIL PAGE (THE STAR!)
   ========================================================= */
function renderL2Screen() {
  const p = getPickById(state.selectedPickId);
  const isLong = p.side === "Long";
  const activeAnn =
    p.chartData.annotations.find((a) => a.id === state.activeAnnotationId) ||
    p.chartData.annotations[0];

  // Calculate quick profit/risk estimate in INR
  const margin = state.estimatorMargin;
  const estProfit = (margin * p.expectedProfitNum) / 100;
  const rrParts = p.rrRatio.split(":").map((s) => parseFloat(s.trim()));
  const rrMult = rrParts[1] || 2;
  const estRisk = estProfit / rrMult;

  const annotationChips = p.chartData.annotations
    .map(
      (a) => `
      <button class="callout-chip ${activeAnn.id === a.id ? "active" : ""}" data-select-ann="${a.id}">
        <span class="callout-dot" style="background:${a.color}"></span>
        ${a.label}
      </button>
    `
    )
    .join("");

  const signalTiles = p.signals
    .map(
      (s) => `
      <div class="signal-tile">
        <div class="st-label">${s.label}</div>
        <div class="st-val">${s.value}</div>
        <div class="st-note ${s.bear ? "bear" : ""}">${s.note}</div>
      </div>
    `
    )
    .join("");

  const thesisItems = p.thesisBullets
    .map(
      (b) => `
      <li>
        <span class="thesis-bullet"></span>
        <span>${b}</span>
      </li>
    `
    )
    .join("");

  return `
    <div class="screen">
      <!-- Sticky L2 Top Header -->
      <header class="l2-topbar">
        <div class="l2-top-left">
          <button class="back-btn" data-nav="l1">${ICONS.back}</button>
          <span class="token-icon lg" style="background:${p.iconBg}">${p.iconText}</span>
          <div class="l2-title-group">
            <div class="l2-title-row">
              <span class="l2-sym">${p.symbol}</span>
              <span class="side-pill ${isLong ? "long-solid" : "short-solid"}">${p.side} ${p.leverage}</span>
            </div>
            <div class="l2-sub-price">
              LTP <strong>$${p.ltp}</strong>
              <span style="color:${p.ltpUp ? "var(--cdx-green-dark)" : "var(--cdx-red)"};font-weight:700">${p.ltpChange}</span>
              • ${p.market}
            </div>
          </div>
        </div>
        <div class="l2-top-actions">
          <button class="icon-square-btn" data-share-pick="${p.id}" title="Copy L2 Deep Link">${ICONS.share}</button>
        </div>
      </header>

      <div class="screen-scroll">
        <div class="l2-content">

          <!-- 1. Hero Conviction & Advisor Attribution Card -->
          <section class="l2-card">
            <div class="l2-hero-top">
              <div>
                <div class="l2-status-pill">
                  <span class="pulse"></span>
                  ${p.statusLabel}
                </div>
                <div class="l2-urgency">
                  Valid till <strong>${p.validTill}</strong> • ${p.urgencyLeft}
                </div>
              </div>
              <div class="l2-profit-hero">
                <div class="big">${p.expectedProfit}</div>
                <div class="sub">Expected Profit</div>
              </div>
            </div>

            <div class="advisor-strip">
              <div class="advisor-left">
                <div class="advisor-avatar">${p.advisor.initials}</div>
                <div>
                  <div class="advisor-name">
                    ${p.advisor.name}
                    <span class="verified-check">${ICONS.verified}</span>
                  </div>
                  <div class="advisor-role">${p.advisor.role} • ${p.publishedAgo}</div>
                </div>
              </div>
              <span class="desk-badge">${p.advisor.desk}</span>
            </div>
          </section>

          <!-- 2. Entry Range, TP & SL Ladder + Quick Estimator -->
          <section class="l2-card">
            <div class="l2-section-head">
              <span class="l2-section-title">Trade Levels (Auto-Applied on Trade Pad)</span>
              <span class="rr-pill">R:R ${p.rrRatio}</span>
            </div>

            <div class="l2-levels-grid">
              <div class="level-box sl">
                <div class="lbl">Stop Loss</div>
                <div class="val">$${p.stopLoss}</div>
                <div class="delta">${p.slDelta}</div>
              </div>
              <div class="level-box entry">
                <div class="lbl">Entry Range</div>
                <div class="val">${p.entryRange}</div>
                <div class="delta">Optimal Zone</div>
              </div>
              <div class="level-box tp">
                <div class="lbl">Take Profit</div>
                <div class="val">$${p.takeProfit}</div>
                <div class="delta">${p.tpDelta}</div>
              </div>
            </div>

            <div class="range-track-wrap">
              <div class="range-track">
                <div class="range-entry-bar" style="left:${p.slider.entryStart}%;width:${p.slider.entryWidth}%"></div>
                <span class="range-dot sl"></span>
                <span class="range-dot tp"></span>
                <span class="range-ltp-pin ${p.ltpUp ? "up" : ""}" style="left:${p.slider.ltpPos}%"></span>
              </div>
            </div>

            <!-- Interactive Confidence Estimator -->
            <div class="estimator-box">
              <div class="estimator-top">
                <span class="estimator-label">Estimate Outcome (${p.leverage})</span>
                <div class="amount-pills">
                  ${[1000, 5000, 10000, 25000]
                    .map(
                      (amt) =>
                        `<button class="amt-pill ${margin === amt ? "active" : ""}" data-set-margin="${amt}">₹${amt >= 1000 ? amt / 1000 + "K" : amt}</button>`
                    )
                    .join("")}
                </div>
              </div>
              <div class="estimator-result">
                <div class="est-item">
                  <span>Target Profit</span>
                  <strong class="pos">+${formatINR(estProfit)}</strong>
                </div>
                <div class="est-item">
                  <span>Max SL Risk</span>
                  <strong class="neg">-${formatINR(estRisk)}</strong>
                </div>
              </div>
            </div>
          </section>

          <!-- 3. Annotated Visual Chart (Easy-to-Understand Signals) -->
          <section class="chart-card">
            <div class="chart-card-head">
              <span class="l2-section-title">Annotated Setup Chart</span>
              <span class="chart-tf-pill">${p.timeframe}</span>
            </div>
            <div class="chart-canvas-wrap">
              ${renderAnnotatedChart(p, activeAnn.id, false)}
            </div>
            <div class="chart-callout-bar">
              ${annotationChips}
            </div>
            <div class="callout-explainer">
              <strong>${activeAnn.label}:</strong> ${activeAnn.explainer}
            </div>
          </section>

          <!-- 4. Thesis-Led Advisory Analysis (Why Now + Signals + Summary) -->
          <section class="l2-card">
            <div class="l2-section-head">
              <span class="l2-section-title">Why This Trade Now</span>
              <span style="font-size:11px;font-weight:700;color:var(--cdx-blue)">Advisory Brief</span>
            </div>

            <div class="catalyst-box">
              <div class="catalyst-eyebrow">⚡ Catalyst & Urgency</div>
              <div class="catalyst-text">${p.catalyst}</div>
            </div>

            <div class="signals-grid">
              ${signalTiles}
            </div>

            <div class="l2-section-head" style="margin-top:4px;margin-bottom:8px;">
              <span class="l2-section-title">Trade Summary & Logic</span>
            </div>
            <ul class="thesis-list">
              ${thesisItems}
            </ul>

            <div class="invalidation-strip">
              <strong>Invalidation Rule:</strong> ${p.invalidation}
            </div>
          </section>

          <!-- 5. Trust & Execution Confidence -->
          <section class="l2-card">
            <div class="trust-grid">
              <div class="trust-item">
                <strong>${p.tradersViewing}</strong>
                <span>Traders viewing</span>
              </div>
              <div class="trust-item">
                <strong>Isolated</strong>
                <span>Margin Mode</span>
              </div>
              <div class="trust-item">
                <strong>Auto TP/SL</strong>
                <span>Pre-filled</span>
              </div>
            </div>
            <p class="disclaimer-note">
              Research powered by ${p.advisor.desk}. Futures trading carries market risk; always verify margin & stop-loss levels before confirming on the Trade Pad.
            </p>
          </section>

        </div>
      </div>

      <!-- Sticky Full-Width CTA to Trade Pad -->
      <div class="l2-sticky-cta">
        <div class="l2-cta-meta">
          <span>Pre-filled: <strong>${p.side} ${p.leverage} • TP $${p.takeProfit} / SL $${p.stopLoss}</strong></span>
          <span style="color:var(--cdx-green-dark);font-weight:700">${p.expectedProfit} Est.</span>
        </div>
        <button class="l2-primary-btn ${isLong ? "long" : "short"}" data-open-tradepad="${p.id}">
          ${isLong ? `Buy / Long ${p.symbol} (${p.leverage})` : `Sell / Short ${p.symbol} (${p.leverage})`} →
        </button>
      </div>
    </div>
  `;
}

/* =========================================================
   SCREEN 4: TRADE PAD (Exact CoinDCX Replica, frames 00:16-18)
   ========================================================= */
function renderTradePadScreen() {
  const p = getPickById(state.selectedPickId);
  const isLong = p.side === "Long";

  const step = p.ltpNum > 1000 ? 12 : 0.02;
  const fmt = (v) => (p.ltpNum > 1000 ? Math.round(v).toLocaleString("en-US") : v.toFixed(2));

  return `
    <div class="screen">
      <div class="tp-market-tabs">
        <button class="back-btn" style="width:26px;height:26px" data-open-l2="${p.id}">${ICONS.back}</button>
        <span>INR Futures</span>
        <span class="${p.market === "Crypto" ? "active" : ""}">USDT Futures</span>
        <span class="${p.market === "Global" ? "active" : ""}">Global Futures</span>
      </div>

      <div class="screen-scroll">
        <div class="tp-pair-bar">
          <div class="tp-pair-left">
            <span class="token-icon" style="background:${p.iconBg}">${p.iconText}</span>
            <div>
              <div class="tp-pair-name">${p.symbol} ▾</div>
              <div class="tp-pair-price">
                <strong>${p.ltp}</strong>
                <span style="color:${p.ltpUp ? "var(--cdx-green-dark)" : "var(--cdx-red)"};font-weight:600">(${p.ltpChange})</span>
              </div>
            </div>
          </div>
          <button class="proto-chip" data-open-l2="${p.id}" style="font-size:11px">← View L2 Brief</button>
        </div>

        <!-- Auto-Applied Expert Pick Banner -->
        <div class="tp-prefill-banner ${isLong ? "" : "short"}">
          <span>✓ Expert Pick Auto-Filled (${p.side} ${p.leverage})</span>
          <span>TP ${p.takeProfit} • SL ${p.stopLoss}</span>
        </div>

        <!-- Mini TradingView-style Chart -->
        <div class="tp-mini-chart">
          ${renderTradePadMiniChart(p)}
        </div>

        <div class="tp-order-tabs">
          <span class="active">Trade</span>
          <span>Positions</span>
          <span>Orders</span>
        </div>

        <div class="tp-body">
          <!-- Orderbook Left -->
          <div>
            <div class="orderbook-head">
              <span>Price</span>
              <span>Amt (USDT)</span>
            </div>
            <div class="ob-row ask"><span>${fmt(p.ltpNum + step * 3)}</span><span class="sz">26.50K</span></div>
            <div class="ob-row ask"><span>${fmt(p.ltpNum + step * 2)}</span><span class="sz">1.26L</span></div>
            <div class="ob-row ask"><span>${fmt(p.ltpNum + step)}</span><span class="sz">49.86K</span></div>
            <div class="ob-mid">${p.ltp}</div>
            <div class="ob-row bid"><span>${fmt(p.ltpNum - step)}</span><span class="sz">34.72K</span></div>
            <div class="ob-row bid"><span>${fmt(p.ltpNum - step * 2)}</span><span class="sz">82.10K</span></div>
            <div class="ob-row bid"><span>${fmt(p.ltpNum - step * 3)}</span><span class="sz">19.45K</span></div>
          </div>

          <!-- Order Form Right -->
          <div class="tp-form">
            <div class="tp-lev-row">
              <div class="tp-select-box"><span>Isolated</span><span>▾</span></div>
              <div class="tp-select-box"><span>${p.leverage}</span><span>▾</span></div>
            </div>

            <div class="tp-side-toggle">
              <button class="${isLong ? "active-long" : ""}">Long</button>
              <button class="${!isLong ? "active-short" : ""}">Short</button>
            </div>

            <div class="tp-select-box"><span>Market</span><span>▾</span></div>

            <div class="tp-input-box">
              <input id="tpAmountInput" type="number" value="${state.tradePadAmount}" aria-label="Order margin in INR" />
              <span style="color:var(--text-secondary);font-weight:700">INR</span>
            </div>

            <div class="tp-tpsl-chips">
              <div class="tp-tpsl-chip">
                <span>Take Profit</span>
                <strong style="color:var(--cdx-green-dark)">$${p.takeProfit}</strong>
              </div>
              <div class="tp-tpsl-chip">
                <span>Stop Loss</span>
                <strong style="color:var(--cdx-red)">$${p.stopLoss}</strong>
              </div>
            </div>

            <button class="tp-submit-btn ${isLong ? "long" : "short"}" id="placeOrderBtn">
              ${isLong ? `Confirm Long ${p.symbol}` : `Confirm Short ${p.symbol}`}
            </button>
          </div>
        </div>

        <div class="tp-promo-bar">
          <span>⚡ Trade ${p.market} Futures 24×7 • Start with ₹200</span>
          <button data-toast="Add INR sheet">+ Add INR</button>
        </div>
      </div>

      ${renderBottomNav("futures")}
    </div>
  `;
}

/* =========================================================
   REVAMPED ABOUT TRADE BOTTOM SHEET (On L1)
   ========================================================= */
function openAboutSheet(pickId) {
  const p = getPickById(pickId);
  const isLong = p.side === "Long";
  aboutPanel.innerHTML = `
    <div class="sheet-head">
      <div>
        <div class="sheet-title">About ${p.symbol} Trade</div>
        <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">
          ${p.side} ${p.leverage} • ${p.expectedProfit} Expected Profit • By ${p.advisor.name}
        </div>
      </div>
      <button class="sheet-close" id="closeAboutBtn">${ICONS.close}</button>
    </div>

    <div class="chart-canvas-wrap" style="border-radius:12px;overflow:hidden;margin-bottom:12px;">
      ${renderAnnotatedChart(p, p.chartData.annotations[0].id, true)}
    </div>

    <div class="catalyst-box" style="margin-bottom:10px;">
      <div class="catalyst-eyebrow">⚡ Key Catalyst</div>
      <div class="catalyst-text">${p.catalyst}</div>
    </div>

    <ul class="thesis-list" style="margin-bottom:14px;">
      ${p.thesisBullets
        .slice(0, 2)
        .map((b) => `<li><span class="thesis-bullet"></span><span>${b}</span></li>`)
        .join("")}
    </ul>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <button class="l2-primary-btn" style="height:42px;font-size:13px;background:var(--cdx-blue);box-shadow:none;" data-sheet-l2="${p.id}">
        Full L2 Analysis
      </button>
      <button class="l2-primary-btn ${isLong ? "long" : "short"}" style="height:42px;font-size:13px;box-shadow:none;" data-sheet-tp="${p.id}">
        ${isLong ? "Buy / Long" : "Sell / Short"} →
      </button>
    </div>

    <div class="marketwind-footer">
      <span>Expert Picks by</span>
      <strong>${p.advisor.desk}</strong>
    </div>
  `;
  aboutBackdrop.classList.add("open");
}

function closeAboutSheet() {
  aboutBackdrop.classList.remove("open");
}

/* =========================================================
   ORDER CONFIRMATION SHEET (Trade Pad Demo Finish)
   ========================================================= */
function openOrderConfirmSheet() {
  const p = getPickById(state.selectedPickId);
  const amt = parseFloat(state.tradePadAmount) || 5000;
  const estProfit = (amt * p.expectedProfitNum) / 100;

  orderPanel.innerHTML = `
    <div style="text-align:center;padding:8px 4px 4px;">
      <div style="width:52px;height:52px;border-radius:50%;background:var(--cdx-green-soft);color:var(--cdx-green-dark);display:inline-flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;margin-bottom:10px;">✓</div>
      <div class="sheet-title" style="margin-bottom:4px;">Expert Pick Order Placed!</div>
      <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:14px;">
        ${p.symbol} ${p.side} ${p.leverage} executed with automated TP & SL protection.
      </p>
      <div style="background:var(--bg-subtle);border:1px solid var(--border-light);border-radius:12px;padding:12px;text-align:left;font-size:12px;display:flex;flex-direction:column;gap:6px;margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-secondary)">Margin</span><strong>${formatINR(amt)} (${p.leverage})</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-secondary)">Entry Price</span><strong>$${p.ltp}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-secondary)">Take Profit</span><strong style="color:var(--cdx-green-dark)">$${p.takeProfit} (+${formatINR(estProfit)})</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-secondary)">Stop Loss</span><strong style="color:var(--cdx-red)">$${p.stopLoss}</strong></div>
      </div>
      <button class="l2-primary-btn long" style="height:44px;" id="closeOrderBtn">Back to Expert Picks</button>
    </div>
  `;
  orderBackdrop.classList.add("open");
}

function closeOrderSheet() {
  orderBackdrop.classList.remove("open");
}

/* =========================================================
   PUSH NOTIFICATION → DEEP LINK → L2 FLOW
   ========================================================= */
function triggerPushNotification(pickId = "btc") {
  const p = getPickById(pickId);
  state.pnPickId = p.id;
  document.getElementById("pnTitle").textContent = "CoinDCX Expert Picks";
  document.getElementById("pnHeadline").textContent = p.pn.headline;
  document.getElementById("pnBody").textContent = p.pn.body;

  pnOverlay.classList.remove("show");
  void pnOverlay.offsetWidth; // restart transition
  pnOverlay.classList.add("show");

  clearTimeout(state.pnTimer);
  state.pnTimer = setTimeout(() => {
    pnOverlay.classList.remove("show");
  }, 9000);
}

pnCard.addEventListener("click", () => {
  pnOverlay.classList.remove("show");
  clearTimeout(state.pnTimer);
  closeAboutSheet();
  closeOrderSheet();
  state.selectedPickId = state.pnPickId;
  state.activeAnnotationId = null;
  navigate("l2");
  showToast(`Deep Link Opened → coindcx://expert-picks/${state.pnPickId}`);
});

/* =========================================================
   RENDER & EVENT DELEGATION
   ========================================================= */
function syncProtoControls() {
  document.querySelectorAll(".proto-chip[data-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === state.screen);
  });
  document.querySelectorAll("#headerModeToggle button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.headerMode === state.l1HeaderMode);
  });
}

function navigate(screen, pickId = null) {
  if (pickId) {
    state.selectedPickId = pickId;
    state.activeAnnotationId = null;
  }
  state.screen = screen;
  render();
}

function render() {
  if (state.screen === "home") viewport.innerHTML = renderHomeScreen();
  else if (state.screen === "l1") viewport.innerHTML = renderL1Screen();
  else if (state.screen === "l2") viewport.innerHTML = renderL2Screen();
  else if (state.screen === "tradepad") viewport.innerHTML = renderTradePadScreen();
  syncProtoControls();
}

// Delegated interactions inside phone viewport
viewport.addEventListener("click", (e) => {
  const shareBtn = e.target.closest("[data-share-pick]");
  if (shareBtn) {
    e.stopPropagation();
    const id = shareBtn.dataset.sharePick;
    showToast(`Deep link copied: coindcx.com/expert-picks/${id}`);
    return;
  }

  const aboutBtn = e.target.closest("[data-open-about]");
  if (aboutBtn) {
    e.stopPropagation();
    openAboutSheet(aboutBtn.dataset.openAbout);
    return;
  }

  const tpBtn = e.target.closest("[data-open-tradepad]");
  if (tpBtn) {
    e.stopPropagation();
    navigate("tradepad", tpBtn.dataset.openTradepad);
    return;
  }

  const pnBtn = e.target.closest("[data-trigger-pn]");
  if (pnBtn) {
    e.stopPropagation();
    triggerPushNotification(pnBtn.dataset.triggerPn);
    return;
  }

  const annBtn = e.target.closest("[data-select-ann]");
  if (annBtn) {
    state.activeAnnotationId = annBtn.dataset.selectAnn;
    render();
    return;
  }

  const marginBtn = e.target.closest("[data-set-margin]");
  if (marginBtn) {
    state.estimatorMargin = Number(marginBtn.dataset.setMargin);
    render();
    return;
  }

  const filterBtn = e.target.closest("[data-filter]");
  if (filterBtn) {
    state.l1Filter = filterBtn.dataset.filter;
    render();
    return;
  }

  const l2Btn = e.target.closest("[data-open-l2]");
  if (l2Btn) {
    navigate("l2", l2Btn.dataset.openL2);
    return;
  }

  const navBtn = e.target.closest("[data-nav]");
  if (navBtn) {
    navigate(navBtn.dataset.nav, navBtn.dataset.id || null);
    return;
  }

  if (e.target.closest("#placeOrderBtn")) {
    const inp = document.getElementById("tpAmountInput");
    if (inp) state.tradePadAmount = inp.value || "5000";
    openOrderConfirmSheet();
    return;
  }

  const toastBtn = e.target.closest("[data-toast]");
  if (toastBtn) {
    showToast(toastBtn.dataset.toast);
  }
});

// About Sheet interactions
aboutBackdrop.addEventListener("click", (e) => {
  if (e.target === aboutBackdrop || e.target.closest("#closeAboutBtn")) {
    closeAboutSheet();
    return;
  }
  const toL2 = e.target.closest("[data-sheet-l2]");
  if (toL2) {
    closeAboutSheet();
    navigate("l2", toL2.dataset.sheetL2);
    return;
  }
  const toTp = e.target.closest("[data-sheet-tp]");
  if (toTp) {
    closeAboutSheet();
    navigate("tradepad", toTp.dataset.sheetTp);
  }
});

// Order Sheet interactions
orderBackdrop.addEventListener("click", (e) => {
  if (e.target === orderBackdrop || e.target.closest("#closeOrderBtn")) {
    closeOrderSheet();
    navigate("l1");
  }
});

// Desktop Prototype Controls & Mobile FAB
document.getElementById("protoControls").addEventListener("click", (e) => {
  const pnBtn = e.target.closest("[data-trigger-pn]");
  if (pnBtn) {
    triggerPushNotification(pnBtn.dataset.triggerPn);
    return;
  }
  const navBtn = e.target.closest("[data-nav]");
  if (navBtn) {
    closeAboutSheet();
    closeOrderSheet();
    navigate(navBtn.dataset.nav, navBtn.dataset.id || null);
    return;
  }
  const modeBtn = e.target.closest("[data-header-mode]");
  if (modeBtn) {
    state.l1HeaderMode = modeBtn.dataset.headerMode;
    if (state.screen !== "l1") navigate("l1");
    else render();
  }
});

document.getElementById("toggleProtoBtn").addEventListener("click", (e) => {
  const body = document.getElementById("protoBody");
  const isHidden = body.classList.toggle("hidden");
  e.target.textContent = isHidden ? "Show" : "Hide";
});

document.getElementById("mobilePnFab").addEventListener("click", () => {
  triggerPushNotification("btc");
});

// Support URL deep-linking (e.g. ?pick=btc or ?screen=l2&pick=nvda)
const params = new URLSearchParams(window.location.search);
if (params.get("pick")) {
  state.selectedPickId = params.get("pick").toLowerCase();
  state.screen = params.get("screen") || "l2";
} else if (params.get("screen")) {
  state.screen = params.get("screen");
}

// Initial render
render();
