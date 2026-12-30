/* =========================================================
   Annotated Candlestick Chart Renderer (SVG)
   Dark CoinDCX MarketWind chart theme (#0f151b) for L2 & About
   Light TradingView-style chart for Trade Pad
   ========================================================= */

export function renderAnnotatedChart(pick, activeAnnotationId = null, compact = false) {
  const { sl, entryLow, entryHigh, tp, candles, annotations } = pick.chartData;
  const width = 360;
  const height = compact ? 165 : 215;
  const padTop = 20;
  const padBottom = 18;
  const padLeft = 10;
  const padRight = 56;

  const allPrices = [sl, entryLow, entryHigh, tp];
  candles.forEach(([o, h, l, c]) => allPrices.push(o, h, l, c));
  const rawMin = Math.min(...allPrices);
  const rawMax = Math.max(...allPrices);
  const range = rawMax - rawMin || 1;
  const minP = rawMin - range * 0.12;
  const maxP = rawMax + range * 0.14;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const yOf = (price) => padTop + ((maxP - price) / (maxP - minP)) * plotH;
  const stepX = plotW / (candles.length + 1);
  const xOf = (idx) => padLeft + (idx + 0.8) * stepX;

  const formatPrice = (p) => {
    if (p >= 1000) return Math.round(p).toLocaleString("en-US");
    return p.toFixed(2);
  };

  // Horizontal grid lines
  const gridLines = [0.2, 0.45, 0.7, 0.92].map((frac) => {
    const y = padTop + frac * plotH;
    return `<line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - padRight}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
  }).join("");

  // Entry zone band
  const yEntryTop = yOf(Math.max(entryLow, entryHigh));
  const yEntryBot = yOf(Math.min(entryLow, entryHigh));
  const entryH = Math.max(8, yEntryBot - yEntryTop);

  // TP & SL y-coords
  const yTp = yOf(tp);
  const ySl = yOf(sl);
  const yLtp = yOf(pick.ltpNum);

  // Candles
  const candleEls = candles.map(([o, h, l, c], idx) => {
    const x = xOf(idx);
    const isUp = c >= o;
    const color = isUp ? "#2fa867" : "#dd3345";
    const yH = yOf(h);
    const yL = yOf(l);
    const yTop = yOf(Math.max(o, c));
    const yBot = yOf(Math.min(o, c));
    const bodyH = Math.max(3, yBot - yTop);
    const bodyW = 10;

    return `
      <line x1="${x.toFixed(1)}" y1="${yH.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yL.toFixed(1)}" stroke="${color}" stroke-width="1.5"/>
      <rect x="${(x - bodyW / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${bodyW}" height="${bodyH.toFixed(1)}" rx="1.5" fill="${color}"/>
    `;
  }).join("");

  // Projected path arrow from last candle toward TP
  const lastX = xOf(candles.length - 1);
  const projX = width - padRight - 10;
  const projPath = `
    <path d="M ${lastX + 6} ${yLtp.toFixed(1)} Q ${(lastX + projX) / 2} ${((yLtp + yTp) / 2).toFixed(1)} ${projX} ${yTp.toFixed(1)}"
      fill="none" stroke="#4ade80" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.75"/>
    <circle cx="${projX}" cy="${yTp.toFixed(1)}" r="3.2" fill="#4ade80"/>
  `;

  // Callout pins & labels
  const annEls = annotations.map((ann) => {
    const isFocused = !activeAnnotationId || activeAnnotationId === ann.id;
    const opacity = isFocused ? 1 : 0.35;
    const cx = xOf(ann.candleIdx);
    const cy = yOf(ann.price);
    const dy = ann.align === "above" ? -16 : 16;
    const labelY = Math.max(14, Math.min(height - 10, cy + dy));
    const textW = Math.min(138, ann.label.length * 5.8 + 14);
    const boxX = Math.max(padLeft + 2, Math.min(width - padRight - textW - 4, cx - textW / 2));
    const boxY = labelY - 9;

    return `
      <g opacity="${opacity}" style="transition: opacity 0.2s ease;">
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" fill="${ann.color}" fill-opacity="0.28"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.5" fill="${ann.color}"/>
        <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(boxX + textW / 2).toFixed(1)}" y2="${(ann.align === "above" ? boxY + 18 : boxY).toFixed(1)}" stroke="${ann.color}" stroke-width="1" stroke-dasharray="2 2"/>
        <rect x="${boxX.toFixed(1)}" y="${boxY.toFixed(1)}" width="${textW.toFixed(1)}" height="18" rx="5" fill="#17212b" stroke="${ann.color}" stroke-width="1"/>
        <text x="${(boxX + textW / 2).toFixed(1)}" y="${(boxY + 12.2).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="700" font-family="Inter, -apple-system, sans-serif">${ann.label}</text>
      </g>
    `;
  }).join("");

  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" style="height:${height}px" role="img" aria-label="${pick.symbol} annotated trade chart">
      ${gridLines}

      <!-- Entry Zone Band -->
      <rect x="${padLeft}" y="${yEntryTop.toFixed(1)}" width="${plotW}" height="${entryH.toFixed(1)}" fill="rgba(96, 165, 250, 0.14)"/>
      <text x="${padLeft + 4}" y="${(yEntryTop + 10).toFixed(1)}" fill="#93c5fd" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">ENTRY ZONE</text>

      <!-- Take Profit Line -->
      <line x1="${padLeft}" y1="${yTp.toFixed(1)}" x2="${width - padRight}" y2="${yTp.toFixed(1)}" stroke="#2fa867" stroke-width="1.2" stroke-dasharray="4 3"/>
      <rect x="${width - padRight + 2}" y="${(yTp - 8.5).toFixed(1)}" width="52" height="17" rx="4" fill="#2fa867"/>
      <text x="${width - padRight + 28}" y="${(yTp + 3).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">TP ${formatPrice(tp)}</text>

      <!-- Stop Loss Line -->
      <line x1="${padLeft}" y1="${ySl.toFixed(1)}" x2="${width - padRight}" y2="${ySl.toFixed(1)}" stroke="#dd3345" stroke-width="1.2" stroke-dasharray="4 3"/>
      <rect x="${width - padRight + 2}" y="${(ySl - 8.5).toFixed(1)}" width="52" height="17" rx="4" fill="#dd3345"/>
      <text x="${width - padRight + 28}" y="${(ySl + 3).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">SL ${formatPrice(sl)}</text>

      <!-- Current LTP Line -->
      <line x1="${padLeft}" y1="${yLtp.toFixed(1)}" x2="${width - padRight}" y2="${yLtp.toFixed(1)}" stroke="rgba(255,255,255,0.28)" stroke-width="0.9" stroke-dasharray="2 2"/>
      <rect x="${width - padRight + 2}" y="${(yLtp - 7.5).toFixed(1)}" width="52" height="15" rx="3" fill="#2c3746"/>
      <text x="${width - padRight + 28}" y="${(yLtp + 2.8).toFixed(1)}" text-anchor="middle" fill="#e2e8f0" font-size="8" font-weight="700" font-family="Inter, sans-serif">${formatPrice(pick.ltpNum)}</text>

      ${candleEls}
      ${projPath}
      ${annEls}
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

  // Simple smooth moving average overlay line (WMA 9 like video frame 00:17)
  const maPoints = candles.map((c, i) => {
    const x = padLeft + (i + 0.5) * stepX;
    const y = yOf((c[0] + c[3]) / 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  const yLtp = yOf(pick.ltpNum);

  return `
    <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:128px;display:block;">
      <text x="6" y="11" fill="#687082" font-size="9" font-family="Inter, sans-serif">VWAP • WMA 9 close 0</text>
      <line x1="${padLeft}" y1="${yLtp.toFixed(1)}" x2="${width - padRight}" y2="${yLtp.toFixed(1)}" stroke="#dd3345" stroke-width="1" stroke-dasharray="3 2"/>
      <rect x="${width - padRight + 2}" y="${(yLtp - 7.5).toFixed(1)}" width="46" height="15" rx="3" fill="${pick.ltpUp ? "#2fa867" : "#dd3345"}"/>
      <text x="${width - padRight + 25}" y="${(yLtp + 2.8).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">${pick.ltp}</text>
      ${bars}
      <polyline points="${maPoints}" fill="none" stroke="#f59e0b" stroke-width="1.3" opacity="0.85"/>
    </svg>
  `;
}
