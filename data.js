/* =========================================================
   CoinDCX Expert Picks Dataset
   Concise, coherent 3-line rationales designed for single-screen L2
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
    publishedAt: "30 Dec, 11:12 AM",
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
    rrRatio: "1 : 2.18",
    iconBg: "#f7931a",
    iconText: "₿",
    advisor: {
      name: "Rajneesh",
      desk: "MARKET WIND"
    },
    pn: {
      headline: "BTC Long 15x • +24% Expected profit",
      body: "Strong ETF inflows (+$412M) and a 4H hammer bounce off $86.8K support. Tap for chart & trade levels."
    },
    teaser: "ETF inflows (+$412M) + 4H bounce off $86.8K support",
    rationale: [
      "Spot ETF inflows (+$412M) stepped in right after the $86.4K liquidity sweep.",
      "4H bullish hammer reclaimed the 200-EMA with 14-day RSI turning up from 36.",
      "Targeting $88,920 supply zone; trade invalidates below $86,120 stop loss."
    ],
    timeframe: "4H",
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
        [86740, 86980, 86420, 86890],
        [86890, 87280, 86790, 87180],
        [87180, 87420, 86950, 87060],
        [87060, 87350, 86920, 87290],
        [87290, 87510, 87010, 87085]
      ],
      callouts: [
        { label: "Hammer bounce", candleIdx: 5, price: 86420, align: "below", color: "#2fa867" }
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
    publishedAt: "29 Dec, 8:06 PM",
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
    rrRatio: "1 : 1.75",
    iconBg: "#76b900",
    iconText: "N",
    advisor: {
      name: "Rajneesh",
      desk: "MARKET WIND"
    },
    pn: {
      headline: "NVDA Long 10x • +21% Expected profit",
      body: "Clean bounce off $139.3 VWAP support with higher-low structure. Tap to view levels."
    },
    teaser: "VWAP support bounce + higher-low structure at $139.3",
    rationale: [
      "Stronger hyperscaler AI capex checks brought buyers right at $139.3 anchored VWAP.",
      "Intraday dip (-1.18%) held higher-low structure on declining sell volume.",
      "Targeting prior session resistance at $143.59; invalidates below $137.78."
    ],
    timeframe: "1H",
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
        [139.4, 140.3, 139.1, 140.1],
        [140.1, 141.2, 139.9, 141.0],
        [141.0, 141.9, 140.7, 141.5],
        [141.5, 141.8, 140.4, 140.8],
        [140.8, 141.3, 140.2, 140.5],
        [140.5, 141.1, 140.1, 140.61]
      ],
      callouts: [
        { label: "VWAP support", candleIdx: 4, price: 139.1, align: "below", color: "#2fa867" }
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
    publishedAt: "28 Dec, 9:23 PM",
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
    rrRatio: "1 : 1.82",
    iconBg: "#007db8",
    iconText: "D",
    advisor: {
      name: "Rohan",
      desk: "MARKET WIND"
    },
    pn: {
      headline: "DELL Short 8x • +30% Expected profit",
      body: "Rejection at $364 supply after an 11% 4-day rally. Tap for Short setup & levels."
    },
    teaser: "Rejection at $364 supply after 11% 4-day rally",
    rationale: [
      "Extended 11% four-session rally ran into heavy supply and margin concerns at $364.",
      "Repeated upper-wick rejections with overbought RSI turning lower.",
      "Thin volume below $356 opens a move to $346.61; stop loss above $368."
    ],
    timeframe: "4H",
    chartData: {
      sl: 368,
      entryLow: 356,
      entryHigh: 361.4,
      tp: 346.61,
      candles: [
        [355.0, 358.2, 354.1, 357.8],
        [357.8, 361.5, 357.2, 360.9],
        [360.9, 364.8, 360.2, 363.2],
        [363.2, 366.5, 361.0, 361.6],
        [361.6, 363.1, 359.2, 359.8],
        [359.8, 362.0, 358.6, 361.1],
        [361.1, 363.4, 359.5, 360.0],
        [360.0, 361.2, 358.0, 358.9],
        [358.9, 361.0, 358.4, 360.5],
        [360.5, 361.1, 359.6, 360.19]
      ],
      callouts: [
        { label: "Supply rejection", candleIdx: 3, price: 366.5, align: "above", color: "#dd3345" }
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
    publishedAt: "29 Dec, 9:12 PM",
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
    rrRatio: "1 : 1.55",
    iconBg: "#d49b1a",
    iconText: "Au",
    advisor: {
      name: "Rajneesh",
      desk: "MARKET WIND"
    },
    pn: {
      headline: "XAU Short 11x • +12% Expected profit",
      body: "DXY rebound + breakdown below $3,600 trendline. Tap to view levels."
    },
    teaser: "DXY bounce + breakdown below $3,600 trendline",
    rationale: [
      "Firmer US 10Y yields (+8 bps) lifted DXY, pressuring Gold below $3,600 support.",
      "4H rising wedge broke down cleanly with 20-EMA flipping into resistance.",
      "Targeting $3,532 retracement level; invalidates above $3,670."
    ],
    timeframe: "4H",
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
        [3598, 3608, 3582, 3588],
        [3588, 3595, 3574, 3580],
        [3580, 3592, 3570, 3576],
        [3576, 3584, 3566, 3574],
        [3574, 3580, 3568, 3571.62]
      ],
      callouts: [
        { label: "Trendline break", candleIdx: 5, price: 3608, align: "above", color: "#dd3345" }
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
    publishedAt: "29 Dec, 9:08 PM",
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
    rrRatio: "1 : 3.20",
    iconBg: "#111827",
    iconText: "OIL",
    advisor: {
      name: "Rajneesh",
      desk: "MARKET WIND"
    },
    pn: {
      headline: "CL Long 10x • +35% Expected profit",
      body: "Surprise EIA crude draw (-4.2M bbl) right at $78.30 support. Tap for levels."
    },
    teaser: "EIA inventory draw (-4.2M bbl) at $78.30 support",
    rationale: [
      "Weekly EIA crude inventories drew -4.2M barrels, tightening near-term supply.",
      "Pullback landed directly on multi-week breakout support near $78.10–$78.63.",
      "Tight stop at $77.76 leaves clean upside toward $81.11 prior swing high."
    ],
    timeframe: "4H",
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
      callouts: [
        { label: "Support base", candleIdx: 5, price: 78.0, align: "below", color: "#2fa867" }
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
    publishedAt: "28 Dec, 7:40 PM",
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
    rrRatio: "1 : 1.48",
    iconBg: "#1d4ed8",
    iconText: "US",
    advisor: {
      name: "Ananya",
      desk: "MARKET WIND"
    },
    pn: {
      headline: "NSDQ100 Short 13x • +12% Expected profit",
      body: "Double-top rejection at 28,450 with weakening tech breadth. Tap for levels."
    },
    teaser: "Double-top rejection at 28,450 + tech rebalancing",
    rationale: [
      "Year-end rebalancing out of mega-cap tech capped rallies twice at 28,450.",
      "Index broke below the 28,000 neckline on weakening market breadth.",
      "Targeting 27,602 measured move; stop loss set above double-top at 28,570."
    ],
    timeframe: "4H",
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
        [28380, 28450, 28160, 28190],
        [28190, 28240, 28010, 28050],
        [28050, 28110, 27910, 27960],
        [27960, 28020, 27860, 27910],
        [27910, 27950, 27820, 27890],
        [27890, 27920, 27840, 27869]
      ],
      callouts: [
        { label: "Double top", candleIdx: 4, price: 28450, align: "above", color: "#dd3345" }
      ]
    },
    slider: { entryStart: 26, entryWidth: 35, ltpPos: 73 }
  }
];

export function getPickById(id) {
  return EXPERT_PICKS.find((p) => p.id === id) || EXPERT_PICKS[0];
}
