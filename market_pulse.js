/* =========================================================
   Market Pulse Renderer (Crypto Futures, Spot, Options, Global)
   Matches CoinDCX Global Futures Market Pulse & dcxpulse.vercel.app
   ========================================================= */

import { MARKET_PULSE } from "./market_pulse_data.js";
import { getPickById } from "./data.js";

function renderOutlookCard(outlook) {
  const badgeClass =
    outlook.badgeType === "bull"
      ? "mp-pill-green"
      : outlook.badgeType === "bear"
      ? "mp-pill-red"
      : "mp-pill-neutral";

  return `
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Market outlook</h2>
        <span class="mp-outlook-pill ${badgeClass}">${outlook.badge}</span>
      </div>
      <div class="mp-card">
        <div class="mp-outlook-lines">
          ${outlook.lines
            .map(
              (l) => `
              <div class="mp-outlook-row">
                <span class="mp-region-tag">${l.tag}</span>
                <p>${l.text}</p>
              </div>
            `
            )
            .join("")}
        </div>
        <div class="mp-stat-trio">
          ${outlook.stats
            .map(
              (s) => `
              <div class="mp-stat-box">
                <div class="mp-stat-lbl">${s.label}</div>
                <div class="mp-stat-val">
                  <strong>${s.value}</strong>
                  <span class="${s.tone === "pos" ? "pos" : s.tone === "neg" ? "neg" : ""}">${s.sub}</span>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderRadarRail(items, title = "On the radar") {
  return `
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">${title}</h2>
      </div>
      <div class="mp-hrail">
        ${items
          .map(
            (r) => `
            <article class="mp-radar-card" data-open-l2="${r.id}">
              <div class="mp-radar-eyebrow">Trending →</div>
              <div class="mp-radar-head">
                <div class="mp-radar-id">
                  <span class="token-icon" style="background:${r.iconBg}">${r.iconText}</span>
                  <div>
                    <div class="mp-radar-name">${r.name}</div>
                    <div class="mp-radar-date">${r.date}</div>
                  </div>
                </div>
                <div class="mp-radar-chg ${r.changeUp ? "pos" : "neg"}">
                  <strong>${r.change}</strong>
                  <span>in 24h</span>
                </div>
              </div>
              <div class="mp-radar-news-lbl">In news</div>
              <p class="mp-radar-news">${r.news}</p>
              <div class="mp-radar-stats">
                <div class="mp-rs-row">
                  <span>Sentiment</span>
                  <strong>${r.sentiment}</strong>
                </div>
                <div class="mp-rs-row">
                  <span>${r.s1Label}: <strong>${r.s1Val}</strong></span>
                  <span>${r.s2Label}: <strong>${r.s2Val}</strong></span>
                </div>
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderExpertPicksPlug(pickIds) {
  return `
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Expert picks</h2>
        <button class="section-link" data-nav="l1">View all ›</button>
      </div>
      <div class="mp-hrail">
        ${pickIds
          .map((id) => {
            const p = getPickById(id);
            const isLong = p.side === "Long";
            return `
              <button class="mp-ep-card" data-open-l2="${p.id}">
                <div class="mp-ep-left">
                  <span class="token-icon" style="background:${p.iconBg}">${p.iconText}</span>
                  <div>
                    <div class="mp-ep-top">
                      <strong>${p.symbol}</strong>
                      <span class="side-pill ${isLong ? "long-solid" : "short-solid"}">${p.side} ${p.leverage}</span>
                    </div>
                    <div class="mp-ep-profit">${p.expectedProfit} Expected profit</div>
                  </div>
                </div>
                <span class="mp-ep-link">View L2 ›</span>
              </button>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderWhalesRail(subtitle, whales) {
  return `
    <section class="mp-section">
      <div class="mp-sec-head" style="margin-bottom:2px;">
        <h2 class="mp-sec-title">Trades by whales</h2>
      </div>
      <p class="mp-sec-sub">${subtitle}</p>
      <div class="mp-hrail">
        ${whales
          .map(
            (w) => `
            <article class="mp-whale-card">
              <div class="mp-whale-head">
                <div class="mp-whale-id">
                  <span class="token-icon" style="background:${w.iconBg}">${w.iconText}</span>
                  <div>
                    <div class="mp-whale-top">
                      <strong>${w.symbol}</strong>
                      <span class="mp-whale-badge ${w.badgeTone}">${w.badge}</span>
                    </div>
                    <div class="mp-whale-time">${w.time}</div>
                  </div>
                </div>
                <button class="mp-trade-btn" data-open-tradepad="${w.pickId}">Trade</button>
              </div>
              <div class="mp-whale-grid">
                <div><span>Leverage</span><strong>${w.lev}</strong></div>
                <div><span>Avg. Entry</span><strong>${w.entry}</strong></div>
                <div style="text-align:right"><span>Position Size</span><strong>${w.size}</strong></div>
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderEventsList(events, title = "Upcoming events") {
  return `
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">${title}</h2>
      </div>
      <div class="mp-events-card">
        ${events
          .map(
            (ev) => `
            <div class="mp-event-row">
              <div class="mp-event-date">
                <strong>${ev.date}</strong>
                <span>${ev.time}</span>
              </div>
              <div class="mp-event-body">
                <div class="mp-event-title">${ev.title}</div>
                <div class="mp-event-desc">${ev.desc}</div>
              </div>
            </div>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

/* =========================================================
   CRYPTO FUTURES TAB
   ========================================================= */
function renderCryptoFuturesPulse(state) {
  const d = MARKET_PULSE.crypto_futures;
  const sigTab = state.mpPerpSignalTab || "funding";
  const rows = d.perpSignals[sigTab];

  return `
    ${renderOutlookCard(d.outlook)}
    ${renderRadarRail(d.radar)}
    ${renderExpertPicksPlug(d.expertPickIds)}

    <!-- Funding & OI Heat (CoinGlass-inspired) -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Perp heat & positioning</h2>
        <div class="mp-mini-seg">
          <button class="${sigTab === "funding" ? "active" : ""}" data-mp-sig="funding">Funding</button>
          <button class="${sigTab === "oi" ? "active" : ""}" data-mp-sig="oi">OI Movers</button>
        </div>
      </div>
      <div class="mp-list-card">
        ${rows
          .map(
            (r) => `
            <div class="mp-list-row">
              <div class="mp-list-left">
                <span class="token-icon" style="background:${r.iconBg}">${r.iconText}</span>
                <div>
                  <div class="mp-list-sym">${r.symbol}</div>
                  <div class="mp-list-sub">${r.name}</div>
                </div>
              </div>
              <div class="mp-list-right">
                <div class="mp-list-metric ${r.tone}">
                  <strong>${r.metric}</strong>
                  <span>${r.sub}</span>
                </div>
                <button class="mp-trade-btn-sm" data-open-tradepad="${r.pickId}">Trade</button>
              </div>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    ${renderWhalesRail(d.whalesSubtitle, d.whales)}
    ${renderEventsList(d.events, "Upcoming catalysts & unlocks")}
  `;
}

/* =========================================================
   SPOT TAB (CoinGecko Sectors + SIP / Staking Calculator + News)
   ========================================================= */
function renderSpotPulse(state) {
  const d = MARKET_PULSE.spot;
  const calcMode = state.mpSpotCalcMode || "sip";
  const sipCoin = state.mpSipCoin || "BTC";
  const sipMonthly = state.mpSipMonthly || 5000;
  const sipYears = state.mpSipYears || 3;

  const months = sipYears * 12;
  const invested = sipMonthly * months;
  const r = d.sipCoins[sipCoin].cagr / 12;
  const projected = sipMonthly * (((Math.pow(1 + r, months) - 1) / r) * (1 + r));
  const gainPct = Math.round(((projected - invested) / invested) * 100);

  const fmtINR = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

  const calcContent =
    calcMode === "sip"
      ? `
        <div class="mp-calc-row">
          <span class="mp-calc-lbl">Token</span>
          <div class="mp-chip-group">
            ${["BTC", "ETH", "SOL"]
              .map((c) => `<button class="mp-chip ${sipCoin === c ? "active" : ""}" data-mp-sip-coin="${c}">${c}</button>`)
              .join("")}
          </div>
        </div>
        <div class="mp-calc-row">
          <span class="mp-calc-lbl">Monthly SIP</span>
          <div class="mp-chip-group">
            ${[2000, 5000, 10000]
              .map((a) => `<button class="mp-chip ${sipMonthly === a ? "active" : ""}" data-mp-sip-amt="${a}">₹${a / 1000}K</button>`)
              .join("")}
          </div>
        </div>
        <div class="mp-calc-row">
          <span class="mp-calc-lbl">Horizon</span>
          <div class="mp-chip-group">
            ${[1, 3, 5]
              .map((y) => `<button class="mp-chip ${sipYears === y ? "active" : ""}" data-mp-sip-yrs="${y}">${y}Y</button>`)
              .join("")}
          </div>
        </div>
        <div class="mp-sip-result">
          <div>
            <span>Invested (${sipYears}Y)</span>
            <strong>${fmtINR(invested)}</strong>
          </div>
          <div style="text-align:right">
            <span>Est. value (+${gainPct}%)</span>
            <strong class="pos">${fmtINR(projected)}</strong>
          </div>
        </div>
        <button class="mp-full-btn" data-toast="SIP setup for ${sipCoin} (${fmtINR(sipMonthly)}/mo)">Start ${sipCoin} SIP</button>
      `
      : `
        <div class="mp-staking-list">
          ${d.stakingOptions
            .map(
              (s) => `
              <div class="mp-list-row" style="padding:10px 0;">
                <div class="mp-list-left">
                  <span class="token-icon" style="background:${s.iconBg}">${s.iconText}</span>
                  <div>
                    <div class="mp-list-sym">${s.symbol} <span class="mp-inline-tag">${s.tag}</span></div>
                    <div class="mp-list-sub">${s.name}</div>
                  </div>
                </div>
                <div class="mp-list-right">
                  <div class="mp-list-metric pos">
                    <strong>${s.apy}</strong>
                    <span>Est. APY</span>
                  </div>
                  <button class="mp-trade-btn-sm" data-toast="Opening ${s.symbol} ${s.name}">Earn</button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `;

  return `
    ${renderOutlookCard(d.outlook)}

    <!-- Sector / Category Performance (CoinGecko-style) -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Sector performance</h2>
        <span class="mp-meta-tag">24h change</span>
      </div>
      <div class="mp-sector-grid">
        ${d.sectors
          .map(
            (s) => `
            <div class="mp-sector-card" data-toast="Filtering Spot by ${s.name}">
              <div class="mp-sector-top">
                <strong>${s.name}</strong>
                <span class="${s.up ? "pos" : "neg"}">${s.change}</span>
              </div>
              <div class="mp-sector-mcap">MCap ${s.mcap}</div>
              <div class="mp-sector-leaders">${s.leaders}</div>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    <!-- SIP & Restaking Yield Calculator -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Grow your holdings</h2>
        <div class="mp-mini-seg">
          <button class="${calcMode === "sip" ? "active" : ""}" data-mp-spot-calc="sip">SIP Calc</button>
          <button class="${calcMode === "staking" ? "active" : ""}" data-mp-spot-calc="staking">Restaking</button>
        </div>
      </div>
      <div class="mp-card">
        ${calcContent}
      </div>
    </section>

    <!-- Spot News & Narratives -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">In the news</h2>
      </div>
      <div class="mp-hrail">
        ${d.news
          .map(
            (n) => `
            <article class="mp-radar-card" style="width:265px;">
              <div class="mp-radar-head" style="margin-bottom:8px;">
                <div class="mp-radar-id">
                  <span class="token-icon" style="background:${n.iconBg}">${n.iconText}</span>
                  <div>
                    <div class="mp-radar-name">${n.symbol}</div>
                    <div class="mp-radar-date">${n.time}</div>
                  </div>
                </div>
                <span class="mp-radar-chg ${n.up ? "pos" : "neg"}"><strong>${n.change}</strong></span>
              </div>
              <div class="mp-news-headline">${n.headline}</div>
              <p class="mp-radar-news" style="margin-bottom:0;">${n.summary}</p>
            </article>
          `
          )
          .join("")}
      </div>
    </section>

    <!-- Most Accumulated (CoinDCX Invest style) -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Most accumulated</h2>
      </div>
      <div class="mp-list-card">
        ${d.accumulated
          .map(
            (a) => `
            <div class="mp-list-row" data-toast="Opening ${a.symbol} Spot Buy">
              <div class="mp-list-left">
                <span class="token-icon" style="background:${a.iconBg}">${a.iconText}</span>
                <div>
                  <div class="mp-list-sym">${a.name} <span class="mp-inline-tag">${a.badge}</span></div>
                  <div class="mp-list-sub">${a.symbol}</div>
                </div>
              </div>
              <div class="mp-list-right" style="text-align:right;display:block;">
                <div class="mp-list-sym">${a.price}</div>
                <div class="mp-list-sub ${a.up ? "pos" : "neg"}" style="font-weight:600">${a.change}</div>
              </div>
            </div>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

/* =========================================================
   OPTIONS TAB (Derive.xyz / Lighter.xyz IV, Skew, Max Pain, Strategies)
   ========================================================= */
function renderIvLineChart(points) {
  const w = 328;
  const h = 112;
  const padL = 24;
  const padR = 14;
  const padT = 16;
  const padB = 22;
  const vals = points.map((p) => p.iv);
  const minV = Math.min(...vals) - 2;
  const maxV = Math.max(...vals) + 2;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const coords = points.map((p, i) => {
    const x = padL + (i / (points.length - 1)) * plotW;
    const y = padT + ((maxV - p.iv) / (maxV - minV || 1)) * plotH;
    return { x, y, ...p };
  });

  const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const grid = [0.2, 0.6, 1].map((f) => {
    const y = padT + f * plotH;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="rgba(0,0,0,0.05)" stroke-width="1"/>`;
  }).join("");

  const dotsAndLabels = coords
    .map(
      (c) => `
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3" fill="#4965d2"/>
      <text x="${c.x.toFixed(1)}" y="${(c.y - 7).toFixed(1)}" text-anchor="middle" fill="#1a1a1a" font-size="8.5" font-weight="600" font-family="Inter, sans-serif">${c.iv}%</text>
      <text x="${c.x.toFixed(1)}" y="${h - 5}" text-anchor="middle" fill="#777777" font-size="9" font-family="Inter, sans-serif">${c.label}</text>
    `
    )
    .join("");

  return `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:112px;display:block;">
      ${grid}
      <polyline points="${polyline}" fill="none" stroke="#4965d2" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      ${dotsAndLabels}
    </svg>
  `;
}

function renderOptionsPulse(state) {
  const d = MARKET_PULSE.options;
  const assetKey = state.mpOptAsset || "BTC";
  const chartMode = state.mpOptChartMode || "term";
  const a = d.assets[assetKey];
  const points = chartMode === "term" ? a.termStructure : a.volSmile;

  const badgeClass =
    a.badgeType === "bull" ? "mp-pill-green" : a.badgeType === "bear" ? "mp-pill-red" : "mp-pill-neutral";

  return `
    <!-- Volatility Snapshot -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <div class="mp-chip-group">
          ${["BTC", "ETH", "XAUT"]
            .map((k) => `<button class="mp-chip ${assetKey === k ? "active" : ""}" data-mp-opt-asset="${k}">${k}</button>`)
            .join("")}
        </div>
        <span class="mp-outlook-pill ${badgeClass}">${a.badge}</span>
      </div>

      <div class="mp-card">
        <p style="font-size:12px;line-height:1.42;color:#333842;margin-bottom:10px;">${a.summary}</p>
        <div class="mp-stat-trio">
          ${a.stats
            .map(
              (s) => `
              <div class="mp-stat-box">
                <div class="mp-stat-lbl">${s.label}</div>
                <div class="mp-stat-val">
                  <strong>${s.value}</strong>
                  <span class="${s.tone === "pos" ? "pos" : s.tone === "neg" ? "neg" : ""}">${s.sub}</span>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- Implied Volatility Chart (Term Structure / Vol Smile) -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Implied volatility</h2>
        <div class="mp-mini-seg">
          <button class="${chartMode === "term" ? "active" : ""}" data-mp-opt-chart="term">Term</button>
          <button class="${chartMode === "smile" ? "active" : ""}" data-mp-opt-chart="smile">Vol Smile</button>
        </div>
      </div>
      <div class="mp-card">
        ${renderIvLineChart(points)}
        <p class="mp-chart-caption">${a.chartNote}</p>
      </div>
    </section>

    <!-- Max Pain & OI Walls -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Strike OI & max pain</h2>
        <span class="mp-meta-tag">${a.expiry} • Max pain ${a.maxPain}</span>
      </div>
      <div class="mp-card">
        <div class="mp-oi-legend">
          <span><i style="background:#dd3345"></i>Put OI</span>
          <span><i style="background:#2fa867"></i>Call OI</span>
        </div>
        ${a.strikes
          .map(
            (st) => `
            <div class="mp-oi-row">
              <div class="mp-oi-strike">
                <strong>$${st.strike}</strong>
                <span>${st.note}</span>
              </div>
              <div class="mp-oi-bars">
                <div class="mp-oi-bar-put" style="width:${st.putPct}%"></div>
                <div class="mp-oi-bar-call" style="width:${st.callPct}%"></div>
              </div>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    <!-- Strategy Ideas (1-Tap Options Setups) -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Popular strategies</h2>
      </div>
      <div class="mp-hrail">
        ${d.strategies
          .map(
            (st) => `
            <article class="mp-whale-card">
              <div class="mp-whale-head">
                <div class="mp-whale-id">
                  <span class="token-icon" style="background:${st.iconBg}">${st.iconText}</span>
                  <div>
                    <div class="mp-whale-top">
                      <strong>${st.symbol} ${st.name}</strong>
                    </div>
                    <div class="mp-whale-time">${st.strikes}</div>
                  </div>
                </div>
                <button class="mp-trade-btn" data-toast="Opening ${st.symbol} ${st.name} in Options Chain">Trade</button>
              </div>
              <div class="mp-whale-grid">
                <div><span>${st.m1Label}</span><strong class="pos">${st.m1Val}</strong></div>
                <div><span>${st.m2Label}</span><strong>${st.m2Val}</strong></div>
                <div style="text-align:right"><span>${st.m3Label}</span><strong>${st.m3Val}</strong></div>
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    </section>

    <!-- Notable Block Flows -->
    <section class="mp-section">
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Notable options flows</h2>
      </div>
      <div class="mp-list-card">
        ${d.flows
          .map(
            (f) => `
            <div class="mp-list-row">
              <div>
                <div class="mp-list-sym">${f.contract}</div>
                <div class="mp-list-sub">${f.action} • ${f.premium} premium</div>
              </div>
              <span class="mp-outlook-pill ${f.tone === "pos" ? "mp-pill-green" : "mp-pill-red"}">${f.bias}</span>
            </div>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

/* =========================================================
   GLOBAL FUTURES TAB (Baseline matching market_pulse.MP4)
   ========================================================= */
function renderGlobalPulse() {
  const d = MARKET_PULSE.global;
  return `
    ${renderOutlookCard(d.outlook)}
    ${renderRadarRail(d.radar)}
    ${renderExpertPicksPlug(d.expertPickIds)}
    ${renderWhalesRail(d.whalesSubtitle, d.whales)}
    ${renderEventsList(d.events)}
  `;
}

/* =========================================================
   MAIN MARKET PULSE SCREEN SHELL
   ========================================================= */
export function renderMarketPulseScreen(state, icons, renderBottomNav) {
  const tab = state.mpTab || "crypto_futures";
  const meta = MARKET_PULSE[tab];

  let bodyHtml = "";
  if (tab === "crypto_futures") bodyHtml = renderCryptoFuturesPulse(state);
  else if (tab === "spot") bodyHtml = renderSpotPulse(state);
  else if (tab === "options") bodyHtml = renderOptionsPulse(state);
  else bodyHtml = renderGlobalPulse();

  return `
    <div class="screen">
      <!-- Top Search Bar matching Global Futures Market Pulse -->
      <header class="mp-topbar">
        <button class="back-btn" data-nav="home">${icons.back}</button>
        <div class="mp-search-pill">
          ${icons.search}
          <span>${meta.searchPlaceholder}</span>
        </div>
        <button class="back-btn icon-badge-wrap" data-trigger-pn="btc" title="Trigger Expert Pick Push Notification">
          ${icons.bell}
          <span class="icon-badge-dot" style="top:1px;right:1px;min-width:14px;height:14px;font-size:8.5px;">1</span>
        </button>
      </header>

      <!-- Product Context Tabs: Markets | Expert Picks | Market Pulse -->
      <div class="mp-primary-tabs">
        <button class="mp-ptab" data-nav="l1">Markets</button>
        <button class="mp-ptab" data-nav="l1">Expert Picks</button>
        <button class="mp-ptab active">Market Pulse</button>
      </div>

      <!-- Market Pulse Vertical Switcher (Crypto Futures / Spot / Options / Global) -->
      <div class="mp-vertical-bar">
        <button class="mp-vchip ${tab === "crypto_futures" ? "active" : ""}" data-mp-tab="crypto_futures">Crypto Futures</button>
        <button class="mp-vchip ${tab === "spot" ? "active" : ""}" data-mp-tab="spot">Spot</button>
        <button class="mp-vchip ${tab === "options" ? "active" : ""}" data-mp-tab="options">Options</button>
        <button class="mp-vchip ${tab === "global" ? "active" : ""}" data-mp-tab="global">Global</button>
      </div>

      <div class="screen-scroll mp-scroll-body">
        ${bodyHtml}
      </div>

      ${renderBottomNav("pulse")}
    </div>
  `;
}
