/* =========================================================
   Market Pulse Data across 4 CoinDCX Product Lines:
   1. Crypto Futures (CoinGlass + Perp Catalysts + Expert Picks plug)
   2. Spot (CoinGecko Sectors + SIP/Staking Calculator + News)
   3. Options (Derive.xyz / Lighter.xyz IV Term, Skew, Max Pain, Strategies)
   4. Global Futures (Baseline matching CoinDCX market_pulse.MP4)
   ========================================================= */

export const MARKET_PULSE = {
  crypto_futures: {
    label: "Crypto Futures",
    searchPlaceholder: "Search in Crypto Futures",
    outlook: {
      badge: "Bullish",
      badgeType: "bull",
      lines: [
        { tag: "BTC", text: "Perp OI climbed 6.4% as spot ETFs added +$412M; funding stayed negative." },
        { tag: "ALTS", text: "SOL and ZEC lead 24h momentum while $184M in shorts were liquidated." }
      ],
      stats: [
        { label: "Total OI", value: "$68.4B", sub: "+4.2%", tone: "pos" },
        { label: "Fear & Greed", value: "62", sub: "Greed", tone: "pos" },
        { label: "Top Traders", value: "64%", sub: "Long", tone: "pos" }
      ]
    },
    radar: [
      {
        id: "btc",
        symbol: "BTC",
        name: "Bitcoin",
        iconBg: "#f7931a",
        iconText: "₿",
        date: "Dec 30, 2026",
        change: "+1.42%",
        changeUp: true,
        news: "Spot ETFs logged +$412M net inflows right after the $86.4K liquidity sweep.",
        sentiment: "54% long / 46% short",
        s1Label: "Funding",
        s1Val: "-0.004%",
        s2Label: "Support / Res",
        s2Val: "86.4K / 88.9K"
      },
      {
        id: "cl",
        symbol: "SOL",
        name: "Solana",
        iconBg: "#9945ff",
        iconText: "S",
        date: "Dec 30, 2026",
        change: "+4.80%",
        changeUp: true,
        news: "Firedancer validator client crossed 22% mainnet stake share, boosting perp volume.",
        sentiment: "61% long / 39% short",
        s1Label: "Funding",
        s1Val: "+0.011%",
        s2Label: "Support / Res",
        s2Val: "184 / 204"
      },
      {
        id: "xau",
        symbol: "HYPE",
        name: "Hyperliquid",
        iconBg: "#0f766e",
        iconText: "H",
        date: "Dec 30, 2026",
        change: "-5.23%",
        changeUp: false,
        news: "Over-leveraged long flush cleared $18M OI into the $62.5 demand shelf.",
        sentiment: "43% long / 57% short",
        s1Label: "Funding",
        s1Val: "-0.018%",
        s2Label: "Support / Res",
        s2Val: "62.5 / 71.0"
      }
    ],
    expertPickIds: ["btc", "xau", "cl"],
    perpSignals: {
      funding: [
        { symbol: "HYPE", name: "Short squeeze setup", iconBg: "#0f766e", iconText: "H", metric: "-0.018%", sub: "8h funding", tone: "neg", pickId: "btc" },
        { symbol: "BTC", name: "Crowded shorts", iconBg: "#f7931a", iconText: "₿", metric: "-0.004%", sub: "8h funding", tone: "neg", pickId: "btc" },
        { symbol: "ZEC", name: "Longs paying high", iconBg: "#d97706", iconText: "Z", metric: "+0.042%", sub: "8h funding", tone: "pos", pickId: "xau" }
      ],
      oi: [
        { symbol: "ZEC", name: "24h OI surge", iconBg: "#d97706", iconText: "Z", metric: "+28.4%", sub: "$9.4M short liqs", tone: "pos", pickId: "xau" },
        { symbol: "SOL", name: "Fresh longs entering", iconBg: "#9945ff", iconText: "S", metric: "+11.2%", sub: "$4.1B OI", tone: "pos", pickId: "btc" },
        { symbol: "BTC", name: "Steady build-up", iconBg: "#f7931a", iconText: "₿", metric: "+6.4%", sub: "$31.2B OI", tone: "pos", pickId: "btc" }
      ]
    },
    whalesSubtitle: "64% of top perp traders are leaning long on BTC & SOL.",
    whales: [
      { symbol: "BTC", badge: "Whale Longs", badgeTone: "green", iconBg: "#f7931a", iconText: "₿", time: "30 Dec, 11:05 AM", lev: "Long 15x", entry: "86,920", size: "$148.2M", share: "31% whales", pickId: "btc" },
      { symbol: "ETH", badge: "Whale Shorts", badgeTone: "red", iconBg: "#627eea", iconText: "Ξ", time: "30 Dec, 10:40 AM", lev: "Short 10x", entry: "3,185", size: "$62.4M", share: "19% whales", pickId: "btc" }
    ],
    events: [
      { date: "31 Dec", time: "00:30", title: "FOMC Minutes Release", desc: "Key macro volatility trigger for BTC & ETH perps" },
      { date: "1 Jan", time: "05:30", title: "SUI Token Unlock ($84M)", desc: "1.8% circulating supply entering market" },
      { date: "3 Jan", time: "19:00", title: "US ISM Manufacturing PMI", desc: "First macro liquidity print of 2027" }
    ]
  },

  spot: {
    label: "Spot",
    searchPlaceholder: "Search in Spot Markets",
    outlook: {
      badge: "Accumulation",
      badgeType: "bull",
      lines: [
        { tag: "MCAP", text: "Total crypto market cap rose 1.8% to $3.12T with strong spot ETF demand." },
        { tag: "FLOW", text: "Capital rotating into AI, DePIN, and RWA tokens while BTC dominance holds 56.4%." }
      ],
      stats: [
        { label: "Market Cap", value: "$3.12T", sub: "+1.8%", tone: "pos" },
        { label: "BTC Dom.", value: "56.4%", sub: "-0.3%", tone: "neutral" },
        { label: "Altseason", value: "48", sub: "Neutral", tone: "neutral" }
      ]
    },
    sectors: [
      { name: "AI & DePIN", change: "+6.4%", up: true, mcap: "$48.2B", leaders: "RENDER, FET, TAO" },
      { name: "RWA & Tokenized", change: "+4.1%", up: true, mcap: "$19.6B", leaders: "ONDO, LINK, MKR" },
      { name: "Layer 1s", change: "+2.9%", up: true, mcap: "$2.24T", leaders: "BTC, ETH, SOL" },
      { name: "DeFi & Restaking", change: "+1.7%", up: true, mcap: "$112B", leaders: "AAVE, EIGEN, LDO" }
    ],
    sipCoins: {
      BTC: { cagr: 0.42, label: "Bitcoin", price: "₹74,82,100" },
      ETH: { cagr: 0.34, label: "Ethereum", price: "₹2,68,450" },
      SOL: { cagr: 0.48, label: "Solana", price: "₹16,420" }
    },
    stakingOptions: [
      { symbol: "USDT", name: "Flexible Earn", apy: "9.5%", tag: "Low risk", iconBg: "#26a17b", iconText: "₮" },
      { symbol: "SOL", name: "Native Staking", apy: "7.2%", tag: "Auto-compound", iconBg: "#9945ff", iconText: "S" },
      { symbol: "ETH", name: "Liquid Restaking", apy: "4.8%", tag: "EigenLayer", iconBg: "#627eea", iconText: "Ξ" }
    ],
    news: [
      { symbol: "BTC", iconBg: "#f7931a", iconText: "₿", change: "+1.42%", up: true, headline: "Spot BTC ETFs cross $38B cumulative inflows", summary: "Institutional desks added +$412M overnight, absorbing year-end profit taking.", time: "2h ago" },
      { symbol: "ETH", iconBg: "#627eea", iconText: "Ξ", change: "+0.85%", up: true, headline: "Restaking TVL hits new 6-month high", summary: "Over 34% of circulating ETH is now locked across staking and restaking vaults.", time: "4h ago" },
      { symbol: "SOL", iconBg: "#9945ff", iconText: "S", change: "+4.80%", up: true, headline: "Solana DEX volume tops $4.2B in 24h", summary: "Retail spot activity surged following Firedancer validator adoption milestones.", time: "5h ago" }
    ],
    accumulated: [
      { symbol: "BTC", name: "Bitcoin", badge: "Ideal for SIP", price: "₹74,82,100", change: "+1.42%", up: true, iconBg: "#f7931a", iconText: "₿" },
      { symbol: "ETH", name: "Ethereum", badge: "4.8% Restaking", price: "₹2,68,450", change: "+0.85%", up: true, iconBg: "#627eea", iconText: "Ξ" },
      { symbol: "SOL", name: "Solana", badge: "Top Sector", price: "₹16,420", change: "+4.80%", up: true, iconBg: "#9945ff", iconText: "S" }
    ]
  },

  options: {
    label: "Options",
    searchPlaceholder: "Search in Options",
    assets: {
      BTC: {
        spot: "$87,085",
        badge: "Call Skew",
        badgeType: "bull",
        summary: "Front-end IV ticked up ahead of FOMC minutes; calls trade at a +2.4 vol premium over puts.",
        stats: [
          { label: "7D ATM IV", value: "52.4%", sub: "+3.1%", tone: "pos" },
          { label: "IV Rank", value: "64", sub: "Mid-High", tone: "neutral" },
          { label: "Put/Call OI", value: "0.68", sub: "Bullish", tone: "pos" }
        ],
        termStructure: [
          { label: "1D", iv: 58.2 },
          { label: "3D", iv: 54.6 },
          { label: "7D", iv: 52.4 },
          { label: "14D", iv: 50.8 },
          { label: "30D", iv: 51.9 }
        ],
        volSmile: [
          { label: "82K", iv: 57.5 },
          { label: "85K", iv: 53.8 },
          { label: "87K", iv: 51.9 },
          { label: "90K", iv: 54.2 },
          { label: "93K", iv: 58.6 }
        ],
        chartNote: "Elevated 1D IV (58.2%) vs 14D (50.8%) favors calendar spreads or selling rich front-end premium.",
        maxPain: "$87,500",
        expiry: "31 Dec",
        strikes: [
          { strike: "85,000", putPct: 86, callPct: 18, note: "Put wall" },
          { strike: "87,500", putPct: 48, callPct: 52, note: "Max pain" },
          { strike: "90,000", putPct: 14, callPct: 92, note: "Call wall" }
        ]
      },
      ETH: {
        spot: "$3,142",
        badge: "Vol Calm",
        badgeType: "neutral",
        summary: "ETH 7D IV compressed to 58.1%, making directional debit spreads relatively inexpensive.",
        stats: [
          { label: "7D ATM IV", value: "58.1%", sub: "-1.8%", tone: "neg" },
          { label: "IV Rank", value: "41", sub: "Low-Mid", tone: "neutral" },
          { label: "Put/Call OI", value: "0.74", sub: "Balanced", tone: "neutral" }
        ],
        termStructure: [
          { label: "1D", iv: 55.0 },
          { label: "3D", iv: 56.8 },
          { label: "7D", iv: 58.1 },
          { label: "14D", iv: 59.4 },
          { label: "30D", iv: 61.2 }
        ],
        volSmile: [
          { label: "2.9K", iv: 63.1 },
          { label: "3.0K", iv: 59.5 },
          { label: "3.1K", iv: 57.8 },
          { label: "3.3K", iv: 59.9 },
          { label: "3.5K", iv: 64.2 }
        ],
        chartNote: "Upward-sloping contango curve makes short-dated debit spreads attractive for directional plays.",
        maxPain: "$3,150",
        expiry: "31 Dec",
        strikes: [
          { strike: "3,000", putPct: 82, callPct: 20, note: "Put wall" },
          { strike: "3,150", putPct: 45, callPct: 47, note: "Max pain" },
          { strike: "3,350", putPct: 16, callPct: 88, note: "Call wall" }
        ]
      },
      XAUT: {
        spot: "$3,571",
        badge: "Put Demand",
        badgeType: "bear",
        summary: "Gold options show rising downside put skew following the DXY bounce.",
        stats: [
          { label: "7D ATM IV", value: "21.4%", sub: "+2.6%", tone: "pos" },
          { label: "IV Rank", value: "72", sub: "High", tone: "neg" },
          { label: "Put/Call OI", value: "1.18", sub: "Put Skew", tone: "neg" }
        ],
        termStructure: [
          { label: "1D", iv: 23.8 },
          { label: "3D", iv: 22.5 },
          { label: "7D", iv: 21.4 },
          { label: "14D", iv: 20.6 },
          { label: "30D", iv: 19.9 }
        ],
        volSmile: [
          { label: "3500", iv: 25.4 },
          { label: "3540", iv: 23.1 },
          { label: "3570", iv: 21.2 },
          { label: "3600", iv: 21.8 },
          { label: "3640", iv: 23.0 }
        ],
        chartNote: "Put wing trades at a +2.4 vol premium over calls — traders are actively hedging downside.",
        maxPain: "$3,560",
        expiry: "31 Dec",
        strikes: [
          { strike: "3,530", putPct: 90, callPct: 15, note: "Put wall" },
          { strike: "3,560", putPct: 50, callPct: 46, note: "Max pain" },
          { strike: "3,600", putPct: 18, callPct: 78, note: "Call wall" }
        ]
      }
    },
    strategies: [
      { symbol: "BTC", name: "Bull Call Spread", strikes: "87K / 90K • 31 Dec", badge: "Defined Risk", iconBg: "#f7931a", iconText: "₿", m1Label: "Max ROI", m1Val: "+185%", m2Label: "Breakeven", m2Val: "$87,840", m3Label: "Cost", m3Val: "₹1,420" },
      { symbol: "ETH", name: "Iron Condor", strikes: "3K–3.35K • 2 Jan", badge: "Range Play", iconBg: "#627eea", iconText: "Ξ", m1Label: "Max Yield", m1Val: "+14.2%", m2Label: "Win Prob", m2Val: "68%", m3Label: "Margin", m3Val: "₹4,800" },
      { symbol: "XAUT", name: "Protective Put", strikes: "3,550-P • 31 Dec", badge: "Downside Hedge", iconBg: "#d49b1a", iconText: "Au", m1Label: "Delta", m1Val: "-0.34", m2Label: "IV", m2Val: "22.8%", m3Label: "Premium", m3Val: "$18.4" }
    ],
    flows: [
      { contract: "BTC-31DEC-90000-C", action: "Bought 140x", premium: "$412K", bias: "Bullish", tone: "pos" },
      { contract: "ETH-02JAN-3000-P", action: "Sold 850x", premium: "$195K", bias: "Support", tone: "pos" },
      { contract: "XAUT-31DEC-3540-P", action: "Bought 310x", premium: "$84K", bias: "Bearish", tone: "neg" }
    ]
  },

  global: {
    label: "Global",
    searchPlaceholder: "Search in Global Futures",
    outlook: {
      badge: "Bullish",
      badgeType: "bull",
      lines: [
        { tag: "US", text: "S&P 500 is up 0.9%, Nasdaq 100 up 1.5% in the last 24 hours." },
        { tag: "ASIA", text: "KOSPI rose 0.4% and NIKKEI rose 0.7% in the last 24 hours." }
      ],
      stats: [
        { label: "VIX", value: "15.7", sub: "Calm", tone: "pos" },
        { label: "Fear & Greed", value: "49", sub: "Neutral", tone: "neutral" },
        { label: "Top Traders", value: "53%", sub: "Long", tone: "pos" }
      ]
    },
    radar: [
      {
        id: "nvda",
        symbol: "NVDA",
        name: "Nvidia",
        iconBg: "#76b900",
        iconText: "N",
        date: "Dec 24, 2026",
        change: "+4.1%",
        changeUp: true,
        news: "Nvidia rose about 4% after strong hyperscaler AI chip demand checks.",
        sentiment: "58% long / 42% short",
        s1Label: "Support",
        s1Val: "138.0, 135.0",
        s2Label: "Resistance",
        s2Val: "143.6, 146.5"
      },
      {
        id: "dell",
        symbol: "TSLA",
        name: "Tesla",
        iconBg: "#e11d48",
        iconText: "T",
        date: "Dec 24, 2026",
        change: "+1.3%",
        changeUp: true,
        news: "Tesla delivered its first Cybercab to a private buyer in Austin, per reports.",
        sentiment: "50% long / 50% short",
        s1Label: "Support",
        s1Val: "385.0, 382.0",
        s2Label: "Resistance",
        s2Val: "401.0, 405.0"
      }
    ],
    expertPickIds: ["nvda", "dell", "nsdq100"],
    whalesSubtitle: "70% top traders are leaning short on US stocks.",
    whales: [
      { symbol: "ANT", badge: "Whale Favourite", badgeTone: "amber", iconBg: "#c27849", iconText: "AI", time: "24 Dec, 5:47 PM", lev: "Long 8x", entry: "122.5", size: "$261.8M", share: "27% whales", pickId: "nvda" },
      { symbol: "TSLA", badge: "Whale Longs", badgeTone: "green", iconBg: "#e11d48", iconText: "T", time: "24 Dec, 5:47 PM", lev: "Long 9x", entry: "388.5", size: "$13.6M", share: "14% whales", pickId: "dell" }
    ],
    events: [
      { date: "2 Dec", time: "00:30", title: "Nvidia GTC Keynote", desc: "AI updates from GTC Washington" },
      { date: "10 Dec", time: "00:30", title: "FOMC Rate Decision", desc: "Final 2026 decision and dot plot" },
      { date: "10 Dec", time: "19:00", title: "US CPI Inflation", desc: "November inflation print" }
    ]
  }
};
