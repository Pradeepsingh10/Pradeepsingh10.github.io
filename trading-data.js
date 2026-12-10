// ============================================================
//  EDIT THIS FILE to update the Trading page.
//  Social links come from PROFILE in projects.js.
// ============================================================
const TRADING = {
  founder: "Founder, SRL System",
  years: 5,                                   // shown as "5 years in the markets"
  intro: "Market analysis and systematic trading, backed by a trade journal and data.",
  automation: {
    title: "SRL Strategy: Indicator and Expert Advisor",
    status: "Completed",
    summary: "SRL is my own forex trading strategy, built as a TradingView indicator and as an Expert Advisor (EA) for MetaTrader 5.",
    points: [
      "SRL Zone EA, written in MQL5 for MetaTrader 5, trades the strategy automatically.",
      "Built around price zones, with risk-based position sizing, a reward-to-risk target, a break-even stop move and news-time handling.",
      "The SRL indicator on TradingView draws the zones and shows the trend on the 1-hour, 4-hour and daily timeframes."
    ],
    tools: ["MQL5", "MetaTrader 5", "TradingView", "Pine Script"],
    shots: [
      { image: "images/srl-ea-chart.jpg", caption: "SRL Zone EA on XAUUSD, M5 (MetaTrader 5 demo account)" },
      { image: "images/srl-indicator.jpg", caption: "SRL indicator on TradingView, XAUUSD 15m" },
      { image: "images/srl-ea-code.jpg", caption: "SRL Zone EA source code in MetaEditor (excerpt)" }
    ]
  },
  // Certificates: put images in /images. "meta" is the small line under the title.
  certificates: [
    { title: "SEBI Investor Certification", meta: "SEBI · NISM · Jan 2025", image: "images/cert-sebi.jpg" },
    { title: "Elite Trader", meta: "FundedNext · Feb 2025", image: "images/cert-fundednext.jpg" },
    { title: "Phase 1 Completed · 5K Challenge", meta: "Goat Funded Trader · May 2026", image: "images/cert-gft.jpg" },
    { title: "Certificate of Funding", meta: "Blueberry Funded", image: "images/cert-blueberry.jpg" },
    { title: "Reached Funded Stage", meta: "The Funded Room", image: "images/cert-fundedroom.jpg" }
  ],
  // Prop firm payouts: leave empty to show the "Loading" card. Add items later, e.g.
  // { title: "Payout", meta: "Firm name · Month Year", image: "images/payout-1.jpg" },
  payouts: []
};
