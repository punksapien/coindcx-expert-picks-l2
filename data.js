/* =========================================================
   CoinDCX Expert Picks Dataset
   Includes exact calls from CoinDCX screen recording + BTC flagship call
   ========================================================= */

export const EXPERT_PICKS = [
  {
    id: "btc",
    symbol: "BTC",
    pair: "BTC / USDT",
    name: "Bitcoin",
    market: "Crypto",
    side: "Long",
    leverage: "15x",
    leverageNum: 15,
    expectedProfit: "+24%",
    expectedProfitNum: 24,
    validTill: "31 Dec' 26",
    urgencyLeft: "14h 22m left",
    publishedAt: "On 30 Dec 11:12 AM",
    publishedAgo: "18 mins ago",
    stopLoss: "86,120",
    stopLossNum: 86120,
    entryRange: "86,850 - 87,400",
    entryMid: 87125,
    takeProfit: "88,920",
    takeProfitNum: 88920,
    ltp: "87,085",
    ltpNum: 87085,
    ltpChange: "+1.42%",
    ltpUp: true,
    slDelta: "-1.11%",
    tpDelta: "+2.11%",
    rrRatio: "1 : 2.18",
    statusLabel: "In Entry Zone",
    tradersViewing: "1,482",
    iconBg: "#f7931a",
    iconText: "₿",
    advisor: {
      name: "Vikram Mehta, CMT",
      initials: "VM",
      role: "Senior Derivatives Strategist",
      desk: "MARKET WIND",
      verified: true
    },
    pn: {
      headline: "🚀 BTC Long 15x • +24% Est. Profit",
      body: "ETF inflows (+$412M) + 4H Bullish Hammer off $86.8K demand zone. Tap for annotated chart & pre-filled TP/SL."
    },
    teaser: "4H Bullish Hammer + $412M ETF inflow reversal",
    catalyst:
      "Post-session liquidity sweep flushed over-leveraged longs at $86.4K, immediately followed by +$412M net spot ETF inflows and a clean reclaim of the 4H 200-EMA.",
    signals: [
      { label: "14-Day RSI", value: "36.4 → 43.1", note: "Bullish divergence", bear: false },
      { label: "Candle Pattern", value: "4H Hammer", note: "Strong wick absorption", bear: false },
      { label: "Perp Funding", value: "-0.0042%", note: "Short squeeze fuel", bear: false },
      { label: "Spot Volume", value: "2.3x Avg", note: "Institutional buying", bear: false }
    ],
    thesisBullets: [
      "Price swept equal lows at $86,400 and closed back inside the ascending value area with a 2.3x volume spike — classic smart-money accumulation.",
      "Negative perpetual funding (-0.0042%) indicates crowded shorts; a push above $87,650 triggers cascading short-covering toward $88,920.",
      "Risk-reward is asymmetric (1 : 2.18) with tight invalidation just beneath the hammer wick."
    ],
    invalidation: "Close below $86,120 on the 1H candle invalidates the demand reclaim and exits cleanly via Stop Loss.",
    timeframe: "4H Chart",
    chartData: {
      sl: 86120,
      entryLow: 86850,
      entryHigh: 87400,
      tp: 88920,
      candles: [
        [88100, 88350, 87750, 87900],
        [87900, 88050, 87450, 87580],
        [87580, 87720, 87100, 87220],
        [87220, 87400, 86880, 87010],
        [87010, 87150, 86550, 86740],
        [86740, 86980, 86420, 86890], // Bullish Hammer at idx 5
        [86890, 87280, 86790, 87180],
        [87180, 87420, 86950, 87060],
        [87060, 87350, 86920, 87290],
        [87290, 87510, 87010, 87085], // Current candle idx 9
      ],
      annotations: [
        {
          id: "hammer",
          label: "Bullish Hammer",
          color: "#4ade80",
          candleIdx: 5,
          price: 86420,
          align: "below",
          explainer: "Long lower wick at $86,420 shows buyers aggressively absorbed sell pressure at key demand support."
        },
        {
          id: "rsi",
          label: "RSI 14 Reversal (36.4)",
          color: "#60a5fa",
          candleIdx: 6,
          price: 87280,
          align: "above",
          explainer: "14-day RSI printed a higher low while price swept support — a high-probability bullish momentum divergence."
        },
        {
          id: "resistance",
          label: "Target: Supply Zone",
          color: "#facc15",
          candleIdx: 9,
          price: 88920,
          align: "above",
          explainer: "Primary take-profit sits just below prior swing supply at $88,920 to ensure high fill probability."
        }
      ]
    },
    slider: { entryStart: 28, entryWidth: 20, ltpPos: 36 }
  },
  {
    id: "nvda",
    symbol: "NVDA",
    pair: "NVDA / USDT",
    name: "NVIDIA Corp.",
    market: "Global",
    side: "Long",
    leverage: "10x",
    leverageNum: 10,
    expectedProfit: "+21%",
    expectedProfitNum: 21,
    validTill: "31 Dec' 26",
    urgencyLeft: "18h 05m left",
    publishedAt: "On 29 Dec 8:06 PM",
    publishedAgo: "14h ago",
    stopLoss: "137.78",
    stopLossNum: 137.78,
    entryRange: "139.32 - 141.3",
    entryMid: 140.31,
    takeProfit: "143.59",
    takeProfitNum: 143.59,
    ltp: "140.61",
    ltpNum: 140.61,
    ltpChange: "-1.18%",
    ltpUp: false,
    slDelta: "-2.01%",
    tpDelta: "+2.12%",
    rrRatio: "1 : 1.75",
    statusLabel: "In Entry Zone",
    tradersViewing: "964",
    iconBg: "#76b900",
    iconText: "N",
    advisor: {
      name: "Ananya Rao",
      initials: "AR",
      role: "Global Equities & Tech Analyst",
      desk: "MARKET WIND",
      verified: true
    },
    pn: {
      headline: "📈 NVDA Long 10x • +21% Est. Profit",
      body: "Clean bounce off $139.3 VWAP support with higher-low structure ahead of AI capex guidance. Tap for L2 chart."
    },
    teaser: "Higher-low structure + VWAP reclaim at $139.3",
    catalyst:
      "Semiconductor sector ETF (SMH) held key support while hyperscaler AI capex checks came in ahead of consensus — triggering dip-buying right at NVDA's anchored VWAP.",
    signals: [
      { label: "14-Day RSI", value: "48.2 (Rising)", note: "Healthy trend reset", bear: false },
      { label: "Market Structure", value: "HH / HL", note: "Uptrend intact", bear: false },
      { label: "VWAP Support", value: "$139.40", note: "3rd clean defense", bear: false },
      { label: "WMA 9 Cross", value: "Bullish", note: "Momentum turning", bear: false }
    ],
    thesisBullets: [
      "Strong bounce from nearby $139.30 demand zone with consecutive higher highs and higher lows on the 1H chart.",
      "Intraday dip (-1.18%) brought price squarely into the optimal Entry Range ($139.32–$141.30) without breaking structure.",
      "Clear air up to $143.59 prior session high where short-term profit booking is expected."
    ],
    invalidation: "Sustained break below $137.78 breaks the higher-low sequence and triggers automated Stop Loss protection.",
    timeframe: "1H Chart",
    chartData: {
      sl: 137.78,
      entryLow: 139.32,
      entryHigh: 141.30,
      tp: 143.59,
      candles: [
        [139.1, 139.8, 138.6, 139.5],
        [139.5, 140.4, 139.2, 140.2],
        [140.2, 140.9, 139.6, 139.8],
        [139.8, 140.1, 138.9, 139.4],
        [139.4, 140.3, 139.1, 140.1], // Support bounce idx 4
        [140.1, 141.2, 139.9, 141.0],
        [141.0, 141.9, 140.7, 141.5],
        [141.5, 141.8, 140.4, 140.8],
        [140.8, 141.3, 140.2, 140.5],
        [140.5, 141.1, 140.1, 140.61]
      ],
      annotations: [
        {
          id: "support",
          label: "VWAP Support Bounce",
          color: "#4ade80",
          candleIdx: 4,
          price: 139.1,
          align: "below",
          explainer: "Buyers stepped in immediately at $139.10 anchored VWAP, printing a decisive higher low."
        },
        {
          id: "hl",
          label: "Higher Low Retest",
          color: "#60a5fa",
          candleIdx: 8,
          price: 140.2,
          align: "below",
          explainer: "Pullback into entry range on declining volume confirms seller exhaustion before next leg up."
        },
        {
          id: "tp",
          label: "Resistance Target $143.59",
          color: "#facc15",
          candleIdx: 9,
          price: 143.59,
          align: "above",
          explainer: "Prior swing resistance at $143.59 marks the +21% leveraged take-profit target."
        }
      ]
    },
    slider: { entryStart: 26, entryWidth: 34, ltpPos: 48 }
  },
  {
    id: "dell",
    symbol: "DELL",
    pair: "DELL / USDT",
    name: "Dell Technologies",
    market: "Global",
    side: "Short",
    leverage: "8x",
    leverageNum: 8,
    expectedProfit: "+30%",
    expectedProfitNum: 30,
    validTill: "1 Jan' 27",
    urgencyLeft: "1d 10h left",
    publishedAt: "On 28 Dec 9:23 PM",
    publishedAgo: "1d ago",
    stopLoss: "368",
    stopLossNum: 368,
    entryRange: "361.4 - 356",
    entryMid: 358.7,
    takeProfit: "346.61",
    takeProfitNum: 346.61,
    ltp: "360.19",
    ltpNum: 360.19,
    ltpChange: "+0.26%",
    ltpUp: true,
    slDelta: "+2.17%",
    tpDelta: "-3.77%",
    rrRatio: "1 : 1.82",
    statusLabel: "In Entry Zone",
    tradersViewing: "718",
    iconBg: "#007db8",
    iconText: "D",
    advisor: {
      name: "Rohan Kulkarni",
      initials: "RK",
      role: "Derivatives & Mean-Reversion Desk",
      desk: "MARKET WIND",
      verified: true
    },
    pn: {
      headline: "🔻 DELL Short 8x • +30% Est. Profit",
      body: "Shooting Star rejection at $364 supply + 14-Day RSI overbought (71.8). Tap to view Short setup & TP/SL."
    },
    teaser: "Overbought RSI (71.8) + Shooting Star at $364 supply",
    catalyst:
      "DELL rallied 11% in 4 sessions into heavy institutional supply at $364, where margin-compression commentary triggered heavy call-overwriting and rejection wicks.",
    signals: [
      { label: "14-Day RSI", value: "71.8 (Overbought)", note: "Rolling over", bear: true },
      { label: "Candle Pattern", value: "Shooting Star", note: "Upper wick rejection", bear: true },
      { label: "Resistance Zone", value: "$364.00", note: "3x failed breakout", bear: true },
      { label: "Volume Profile", value: "Thin below $356", note: "Fast drop potential", bear: true }
    ],
    thesisBullets: [
      "Repeated upper-wick rejections near $364 supply confirm institutional distribution after an extended short-term run.",
      "14-day RSI crossed below 70 from overbought territory, historically preceding a 3.5–5% mean-reversion move.",
      "Volume vacuum below $356 accelerates downside toward the $346.61 demand gap."
    ],
    invalidation: "Breakout and close above $368 clears supply and exits the short via Stop Loss.",
    timeframe: "4H Chart",
    chartData: {
      sl: 368,
      entryLow: 356,
      entryHigh: 361.4,
      tp: 346.61,
      candles: [
        [355.0, 358.2, 354.1, 357.8],
        [357.8, 361.5, 357.2, 360.9],
        [360.9, 364.8, 360.2, 363.2],
        [363.2, 366.5, 361.0, 361.6], // Shooting star idx 3
        [361.6, 363.1, 359.2, 359.8],
        [359.8, 362.0, 358.6, 361.1],
        [361.1, 363.4, 359.5, 360.0],
        [360.0, 361.2, 358.0, 358.9],
        [358.9, 361.0, 358.4, 360.5],
        [360.5, 361.1, 359.6, 360.19]
      ],
      annotations: [
        {
          id: "star",
          label: "Shooting Star Rejection",
          color: "#f87171",
          candleIdx: 3,
          price: 366.5,
          align: "above",
          explainer: "Long upper wick at $366.5 signals strong supply absorption and failed breakout."
        },
        {
          id: "rsi_ob",
          label: "RSI Overbought (71.8)",
          color: "#fb923c",
          candleIdx: 6,
          price: 363.4,
          align: "above",
          explainer: "Lower high on RSI while retesting $363 confirms fading buyer momentum."
        },
        {
          id: "gap",
          label: "Demand Gap $346.61",
          color: "#4ade80",
          candleIdx: 9,
          price: 346.61,
          align: "below",
          explainer: "Unfilled liquidity gap at $346.61 serves as our high-conviction Short target."
        }
      ]
    },
    slider: { entryStart: 31, entryWidth: 25, ltpPos: 37 }
  },
  {
    id: "xau",
    symbol: "XAU",
    pair: "XAU / USDT",
    name: "Gold Perpetual",
    market: "Crypto",
    side: "Short",
    leverage: "11x",
    leverageNum: 11,
    expectedProfit: "+12%",
    expectedProfitNum: 12,
    validTill: "5 Jan' 27",
    urgencyLeft: "5d 12h left",
    publishedAt: "On 29 Dec 9:12 PM",
    publishedAgo: "13h ago",
    stopLoss: "3,670",
    stopLossNum: 3670,
    entryRange: "3,634 - 3,586",
    entryMid: 3610,
    takeProfit: "3,532",
    takeProfitNum: 3532,
    ltp: "3,571.62",
    ltpNum: 3571.62,
    ltpChange: "-1.40%",
    ltpUp: false,
    slDelta: "+2.75%",
    tpDelta: "-1.11%",
    rrRatio: "1 : 1.55",
    statusLabel: "Moving Toward TP",
    tradersViewing: "842",
    iconBg: "#d49b1a",
    iconText: "Au",
    advisor: {
      name: "Vikram Mehta, CMT",
      initials: "VM",
      role: "Macro & Commodities Desk",
      desk: "MARKET WIND",
      verified: true
    },
    pn: {
      headline: "🥇 XAU Short 11x • +12% Est. Profit",
      body: "DXY rebound + breakdown below $3,600 ascending trendline. Gold already moving toward $3,532 TP."
    },
    teaser: "DXY bounce + breakdown below $3,600 trendline",
    catalyst:
      "US 10Y Treasury yields ticked up +8 bps following firmer macro prints, strengthening DXY and triggering a clean breakdown of Gold's 5-day rising wedge.",
    signals: [
      { label: "14-Day RSI", value: "44.1 (Falling)", note: "Bearish momentum", bear: true },
      { label: "Pattern", value: "Wedge Break", note: "Confirmed on 4H", bear: true },
      { label: "Macro Driver", value: "DXY +0.45%", note: "Headwind for Gold", bear: true },
      { label: "EMA 20", value: "Broken", note: "Now acting as cap", bear: true }
    ],
    thesisBullets: [
      "Clean break below $3,600 psychological support flips prior demand into overhead resistance.",
      "Rising real yields create near-term pressure for non-yielding safe havens like Gold.",
      "Target $3,532 aligns with the 50% Fibonacci retracement of the December impulse."
    ],
    invalidation: "Reclaim above $3,670 invalidates the wedge breakdown.",
    timeframe: "4H Chart",
    chartData: {
      sl: 3670,
      entryLow: 3586,
      entryHigh: 3634,
      tp: 3532,
      candles: [
        [3645, 3662, 3638, 3654],
        [3654, 3665, 3632, 3638],
        [3638, 3648, 3618, 3622],
        [3622, 3634, 3602, 3610],
        [3610, 3620, 3592, 3598],
        [3598, 3608, 3582, 3588], // Breakdown idx 5
        [3588, 3595, 3574, 3580],
        [3580, 3592, 3570, 3576],
        [3576, 3584, 3566, 3574],
        [3574, 3580, 3568, 3571.62]
      ],
      annotations: [
        {
          id: "wedge",
          label: "Trendline Breakdown",
          color: "#f87171",
          candleIdx: 5,
          price: 3598,
          align: "above",
          explainer: "Decisive 4H close below $3,600 trendline confirmed seller control."
        },
        {
          id: "tp_xau",
          label: "0.5 Fib Target $3,532",
          color: "#4ade80",
          candleIdx: 9,
          price: 3532,
          align: "below",
          explainer: "50% Fibonacci retracement level where institutional bids are stacked."
        }
      ]
    },
    slider: { entryStart: 26, entryWidth: 35, ltpPos: 71 }
  },
  {
    id: "cl",
    symbol: "CL",
    pair: "CL / USDT",
    name: "Crude Oil Futures",
    market: "Crypto",
    side: "Long",
    leverage: "10x",
    leverageNum: 10,
    expectedProfit: "+35%",
    expectedProfitNum: 35,
    validTill: "6 Jan' 27",
    urgencyLeft: "6d 11h left",
    publishedAt: "On 29 Dec 9:08 PM",
    publishedAgo: "13h ago",
    stopLoss: "77.76",
    stopLossNum: 77.76,
    entryRange: "78.63 - 79.8",
    entryMid: 79.21,
    takeProfit: "81.11",
    takeProfitNum: 81.11,
    ltp: "78.33",
    ltpNum: 78.33,
    ltpChange: "-3.24%",
    ltpUp: false,
    slDelta: "-0.73%",
    tpDelta: "+3.55%",
    rrRatio: "1 : 3.20",
    statusLabel: "Near Entry Zone",
    tradersViewing: "612",
    iconBg: "#111827",
    iconText: "OIL",
    advisor: {
      name: "Vikram Mehta, CMT",
      initials: "VM",
      role: "Macro & Commodities Desk",
      desk: "MARKET WIND",
      verified: true
    },
    pn: {
      headline: "🛢️ CL Long 10x • +35% Est. Profit",
      body: "EIA inventory draw surprise + 1:3.2 R:R bounce off $78.30 multi-week support. Tap for L2 details."
    },
    teaser: "EIA inventory draw + 1:3.2 R:R at $78.3 support",
    catalyst:
      "Weekly EIA crude inventories posted a larger-than-expected -4.2M barrel draw while WTI pulled back to its multi-week breakout support at $78.30.",
    signals: [
      { label: "14-Day RSI", value: "39.8", note: "Oversold on 4H", bear: false },
      { label: "Risk : Reward", value: "1 : 3.20", note: "High asymmetry", bear: false },
      { label: "EIA Catalyst", value: "-4.2M bbl", note: "Supply tightening", bear: false },
      { label: "Support Shelf", value: "$78.10", note: "Prior breakout base", bear: false }
    ],
    thesisBullets: [
      "Sharp -3.24% shakeout brought Crude right to the lower edge of institutional demand ($78.10–$78.63).",
      "Exceptionally tight Stop Loss at $77.76 yields a 1 : 3.20 Risk-to-Reward profile.",
      "Reclaim of $79.20 opens a swift mean-reversion move to $81.11."
    ],
    invalidation: "Close below $77.76 breaks the multi-week demand shelf.",
    timeframe: "4H Chart",
    chartData: {
      sl: 77.76,
      entryLow: 78.63,
      entryHigh: 79.80,
      tp: 81.11,
      candles: [
        [80.4, 80.9, 80.1, 80.6],
        [80.6, 80.8, 79.9, 80.0],
        [80.0, 80.2, 79.3, 79.5],
        [79.5, 79.7, 78.9, 79.1],
        [79.1, 79.3, 78.4, 78.6],
        [78.6, 78.9, 78.0, 78.5],
        [78.5, 79.0, 78.2, 78.8],
        [78.8, 79.1, 78.1, 78.2],
        [78.2, 78.7, 78.0, 78.4],
        [78.4, 78.6, 78.1, 78.33]
      ],
      annotations: [
        {
          id: "shelf",
          label: "Multi-Week Support",
          color: "#4ade80",
          candleIdx: 5,
          price: 78.0,
          align: "below",
          explainer: "Repeated buying wicks near $78.00 highlight strong physical demand."
        },
        {
          id: "tp_cl",
          label: "Swing High $81.11",
          color: "#facc15",
          candleIdx: 9,
          price: 81.11,
          align: "above",
          explainer: "Take profit sits at prior swing high resistance ($81.11) for +35% at 10x."
        }
      ]
    },
    slider: { entryStart: 26, entryWidth: 35, ltpPos: 17 }
  },
  {
    id: "nsdq100",
    symbol: "NSDQ100",
    pair: "NSDQ100 / USDT",
    name: "Nasdaq 100 Index",
    market: "Global",
    side: "Short",
    leverage: "13x",
    leverageNum: 13,
    expectedProfit: "+12%",
    expectedProfitNum: 12,
    validTill: "31 Dec' 26",
    urgencyLeft: "17h 40m left",
    publishedAt: "On 28 Dec 7:40 PM",
    publishedAgo: "1d ago",
    stopLoss: "28,570",
    stopLossNum: 28570,
    entryRange: "28,318 - 27,980",
    entryMid: 28149,
    takeProfit: "27,602",
    takeProfitNum: 27602,
    ltp: "27,869",
    ltpNum: 27869,
    ltpChange: "-0.22%",
    ltpUp: false,
    slDelta: "+2.52%",
    tpDelta: "-0.96%",
    rrRatio: "1 : 1.48",
    statusLabel: "Moving Toward TP",
    tradersViewing: "530",
    iconBg: "#1d4ed8",
    iconText: "US",
    advisor: {
      name: "Ananya Rao",
      initials: "AR",
      role: "Global Equities & Indices Analyst",
      desk: "MARKET WIND",
      verified: true
    },
    pn: {
      headline: "📉 NSDQ100 Short 13x • +12% Est. Profit",
      body: "Double-top rejection at 28,450 with breadth divergence. Tap to view live L2 setup."
    },
    teaser: "Double-top at 28,450 + mega-cap breadth divergence",
    catalyst:
      "Year-end institutional rebalancing out of extended mega-cap tech created a textbook double-top at 28,450 with weakening advance-decline breadth.",
    signals: [
      { label: "14-Day RSI", value: "58 → 49", note: "Bearish crossover", bear: true },
      { label: "Chart Pattern", value: "Double Top", note: "Neckline broken", bear: true },
      { label: "Yield Pressure", value: "10Y +8 bps", note: "Tech valuation drag", bear: true },
      { label: "Resistance", value: "28,450", note: "Heavy supply cap", bear: true }
    ],
    thesisBullets: [
      "Double-top rejection at 28,450 with declining volume on the second peak indicates buyer fatigue.",
      "Price has already broken below the 28,000 neckline and is trending smoothly toward 27,602.",
      "Tight stop at 28,570 caps upside risk above both peaks."
    ],
    invalidation: "Close above 28,570 invalidates the double-top pattern.",
    timeframe: "4H Chart",
    chartData: {
      sl: 28570,
      entryLow: 27980,
      entryHigh: 28318,
      tp: 27602,
      candles: [
        [28120, 28440, 28080, 28390],
        [28390, 28460, 28210, 28240],
        [28240, 28310, 28100, 28150],
        [28150, 28430, 28120, 28380],
        [28380, 28450, 28160, 28190], // Double top idx 4
        [28190, 28240, 28010, 28050],
        [28050, 28110, 27910, 27960],
        [27960, 28020, 27860, 27910],
        [27910, 27950, 27820, 27890],
        [27890, 27920, 27840, 27869]
      ],
      annotations: [
        {
          id: "dtop",
          label: "Double Top 28,450",
          color: "#f87171",
          candleIdx: 4,
          price: 28450,
          align: "above",
          explainer: "Second failed attempt at 28,450 on lower volume confirmed institutional distribution."
        },
        {
          id: "tp_nsdq",
          label: "Target 27,602",
          color: "#4ade80",
          candleIdx: 9,
          price: 27602,
          align: "below",
          explainer: "Measured-move target from the double-top neckline lands at 27,602."
        }
      ]
    },
    slider: { entryStart: 26, entryWidth: 35, ltpPos: 73 }
  }
];

export function getPickById(id) {
  return EXPERT_PICKS.find((p) => p.id === id) || EXPERT_PICKS[0];
}
