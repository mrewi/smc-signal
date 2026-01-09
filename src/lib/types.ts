export type MarketBias = {
  pair: string;
  timeframe: string;
  bias: "Bullish" | "Bearish" | "Ranging";
  lastStructureEvent: "BOS" | "CHoCH";
  lastLiquidityEvent: "High swept" | "Low swept";
};

export type Signal = {
  id: string;
  pair: string;
  direction: "BUY" | "SELL";
  timeframe: string;
  entry: number;
  stopLoss: number;
  takeProfit: number;
  riskRewardRatio: number;
  status: "Active" | "Pending";
  timestamp: string;
  confluence: {
    marketStructureBreak: boolean;
    liquiditySweep: boolean;
    displacement: boolean;
    orderBlock: boolean;
    premiumDiscount: boolean;
  };
};

export type HistoricalSignal = {
  id: string;
  pair: string;
  timeframe: string;
  direction: "BUY" | "SELL";
  entry: number;
  outcome: "TP Hit" | "SL Hit" | "Breakeven";
  riskRewardRatio: number;
  date: string;
};

export type PerformanceSummaryData = {
  totalSignals: number;
  winCount: number;
  lossCount: number;
  winRate: number;
  averageRR: number;
};
