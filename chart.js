/* =========================================================
   Clean CoinDCX Light-Surface Candlestick Chart Renderer
   Matches CoinDCX Trade Pad & dcxpulse.vercel.app restraint
   ========================================================= */

export function renderAnnotatedChart(pick, height = 168) {
  const { sl, entryLow, entryHigh, tp, candles, callouts = [] } = pick.chartData;
  const width = 344;
  const padTop = 18;
  const padBottom = 16;
  const padLeft = 8;
  const padRight = 56;

  const allPrices = [sl, entryLow, entryHigh, tp];
  candles.forEach(([o, h, l, c]) => allPrices.push(o, h, l, c));
  const rawMin = Math.min(...allPrices);
  const rawMax = Math.max(...allPrices);
  const range = rawMax - rawMin || 1;
  const minP = rawMin - range * 0.14;
  const maxP = rawMax + range * 0.14;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const yOf = (price) => padTop + ((maxP - price) / (maxP - minP)) * plotH;
  const stepX = plotW / (candles.length + 1);
  const xOf = (idx) => padLeft + (idx + 0.75) * stepX;

  const formatPrice = (p) => {
    if (p >= 1000) return Math.round(p).toLocaleString("en-US");
    return p.toFixed(2);
  };

  // Subtle horizontal hairlines (dcxpulse style)
  const gridLines = [0.22, 0.5, 0.78].map((frac) => {
    const y = padTop + frac * plotH;
    return `<line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - padRight}" y2="${y.toFixed(1)}" stroke="rgba(0,0,0,0.05)" stroke-width="1"/>`;
  }).join("");

  // Soft Entry zone band
  const yEntryTop = yOf(Math.max(entryLow, entryHigh));
  const yEntryBot = yOf(Math.min(entryLow, entryHigh));
  const entryH = Math.max(8, yEntryBot - yEntryTop);

  const yTp = yOf(tp);
  const ySl = yOf(sl);
  const yLtp = yOf(pick.ltpNum);

  // Crisp candles
  const candleEls = candles.map(([o, h, l, c], idx) => {
    const x = xOf(idx);
    const isUp = c >= o;
    const color = isUp ? "#2fa867" : "#dd3345";
    const yH = yOf(h);
    const yL = yOf(l);
    const yTop = yOf(Math.max(o, c));
    const yBot = yOf(Math.min(o, c));
    const bodyH = Math.max(2.8, yBot - yTop);
    const bodyW = 9;

    return `
      <line x1="${x.toFixed(1)}" y1="${yH.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yL.toFixed(1)}" stroke="${color}" stroke-width="1.35"/>
      <rect x="${(x - bodyW / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${bodyW}" height="${bodyH.toFixed(1)}" rx="1.2" fill="${color}"/>
    `;
  }).join("");

  // Subtle directional dashed path toward TP
  const lastX = xOf(candles.length - 1);
  const projX = width - padRight - 8;
  const projPath = `
    <path d="M ${lastX + 6} ${yLtp.toFixed(1)} Q ${(lastX + projX) / 2} ${((yLtp + yTp) / 2).toFixed(1)} ${projX} ${yTp.toFixed(1)}"
      fill="none" stroke="#2fa867" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.65"/>
    <circle cx="${projX}" cy="${yTp.toFixed(1)}" r="2.6" fill="#2fa867"/>
  `;

  // Minimal single on-chart pointer (clean, understated, zero tag clutter)
  const calloutEls = callouts.map((c) => {
    const cx = xOf(c.candleIdx);
    const cy = yOf(c.price);
    const dy = c.align === "above" ? -14 : 15;
    const labelY = Math.max(12, Math.min(height - 8, cy + dy));
    return `
      <g>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.2" fill="${c.color}" fill-opacity="0.18"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.8" fill="${c.color}"/>
        <text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" fill="#4b5563" font-size="9.5" font-weight="600" font-family="Inter, -apple-system, sans-serif">${c.label}</text>
      </g>
    `;
  }).join("");

  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" style="height:${height}px" role="img" aria-label="${pick.symbol} setup chart">
      ${gridLines}

      <!-- Entry Zone Band -->
      <rect x="${padLeft}" y="${yEntryTop.toFixed(1)}" width="${plotW}" height="${entryH.toFixed(1)}" fill="rgba(73, 101, 210, 0.08)"/>
      <text x="${padLeft + 4}" y="${(yEntryTop + 9.5).toFixed(1)}" fill="#4965d2" font-size="8.5" font-weight="600" font-family="Inter, sans-serif">Entry zone</text>

      <!-- Take Profit Line -->
      <line x1="${padLeft}" y1="${yTp.toFixed(1)}" x2="${width - padRight}" y2="${yTp.toFixed(1)}" stroke="#2fa867" stroke-width="1.1" stroke-dasharray="3 3"/>
      <rect x="${width - padRight + 3}" y="${(yTp - 8).toFixed(1)}" width="51" height="16" rx="4" fill="#e7f5ee"/>
      <text x="${width - padRight + 28.5}" y="${(yTp + 3).toFixed(1)}" text-anchor="middle" fill="#228750" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">TP ${formatPrice(tp)}</text>

      <!-- Stop Loss Line -->
      <line x1="${padLeft}" y1="${ySl.toFixed(1)}" x2="${width - padRight}" y2="${ySl.toFixed(1)}" stroke="#dd3345" stroke-width="1.1" stroke-dasharray="3 3"/>
      <rect x="${width - padRight + 3}" y="${(ySl - 8).toFixed(1)}" width="51" height="16" rx="4" fill="#fdecef"/>
      <text x="${width - padRight + 28.5}" y="${(ySl + 3).toFixed(1)}" text-anchor="middle" fill="#dd3345" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">SL ${formatPrice(sl)}</text>

      <!-- Current LTP Line -->
      <line x1="${padLeft}" y1="${yLtp.toFixed(1)}" x2="${width - padRight}" y2="${yLtp.toFixed(1)}" stroke="rgba(26,26,26,0.22)" stroke-width="0.9" stroke-dasharray="2 2"/>
      <rect x="${width - padRight + 3}" y="${(yLtp - 7.5).toFixed(1)}" width="51" height="15" rx="4" fill="#f3f4f6"/>
      <text x="${width - padRight + 28.5}" y="${(yLtp + 2.8).toFixed(1)}" text-anchor="middle" fill="#1a1a1a" font-size="8.5" font-weight="600" font-family="Inter, sans-serif">${formatPrice(pick.ltpNum)}</text>

      ${candleEls}
      ${projPath}
      ${calloutEls}
    </svg>
  `;
}

export function renderTradePadMiniChart(pick) {
  const { candles, tp, sl } = pick.chartData;
  const width = 360;
  const height = 128;
  const padTop = 14;
  const padBottom = 16;
  const padLeft = 6;
  const padRight = 50;

  const prices = [];
  candles.forEach(([o, h, l, c]) => prices.push(o, h, l, c));
  const minP = Math.min(...prices, sl) * 0.999;
  const maxP = Math.max(...prices, tp) * 1.001;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const yOf = (p) => padTop + ((maxP - p) / (maxP - minP || 1)) * plotH;
  const stepX = plotW / candles.length;

  const bars = candles.map(([o, h, l, c], i) => {
    const x = padLeft + (i + 0.5) * stepX;
    const col = c >= o ? "#2fa867" : "#dd3345";
    const yTop = yOf(Math.max(o, c));
    const yBot = yOf(Math.min(o, c));
    return `
      <line x1="${x.toFixed(1)}" y1="${yOf(h).toFixed(1)}" x2="${x.toFixed(1)}" y2="${yOf(l).toFixed(1)}" stroke="${col}" stroke-width="1.3"/>
      <rect x="${(x - 4.5).toFixed(1)}" y="${yTop.toFixed(1)}" width="9" height="${Math.max(2.5, yBot - yTop).toFixed(1)}" rx="1" fill="${col}"/>
    `;
  }).join("");

  const maPoints = candles.map((c, i) => {
    const x = padLeft + (i + 0.5) * stepX;
    const y = yOf((c[0] + c[3]) / 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  const yLtp = yOf(pick.ltpNum);

  return `
    <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:128px;display:block;">
      <text x="6" y="11" fill="#777777" font-size="9" font-family="Inter, sans-serif">VWAP • WMA 9 close 0</text>
      <line x1="${padLeft}" y1="${yLtp.toFixed(1)}" x2="${width - padRight}" y2="${yLtp.toFixed(1)}" stroke="#dd3345" stroke-width="1" stroke-dasharray="3 2"/>
      <rect x="${width - padRight + 2}" y="${(yLtp - 7.5).toFixed(1)}" width="46" height="15" rx="3" fill="${pick.ltpUp ? "#2fa867" : "#dd3345"}"/>
      <text x="${width - padRight + 25}" y="${(yLtp + 2.8).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">${pick.ltp}</text>
      ${bars}
      <polyline points="${maPoints}" fill="none" stroke="#f59e0b" stroke-width="1.3" opacity="0.85"/>
    </svg>
  `;
}
