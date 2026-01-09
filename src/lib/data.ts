import type { MarketBias, Signal, HistoricalSignal, PerformanceSummaryData } from './types';

export const marketBiases: MarketBias[] = [
  {
    pair: 'BTCUSDT',
    timeframe: '1h',
    bias: 'Bullish',
    lastStructureEvent: 'BOS',
    lastLiquidityEvent: 'Low swept',
  },
  {
    pair: 'ETHUSDT',
    timeframe: '1h',
    bias: 'Bearish',
    lastStructureEvent: 'CHoCH',
    lastLiquidityEvent: 'High swept',
  },
  {
    pair: 'SOLUSDT',
    timeframe: '15m',
    bias: 'Ranging',
    lastStructureEvent: 'BOS',
    lastLiquidityEvent: 'Low swept',
  },
    {
    pair: 'ADAUSDT',
    timeframe: '4h',
    bias: 'Bullish',
    lastStructureEvent: 'BOS',
    lastLiquidityEvent: 'Low swept',
  },
];

export const activeSignals: Signal[] = [
  {
    id: '1',
    pair: 'BTCUSDT',
    direction: 'BUY',
    timeframe: '15m',
    entry: 68500.5,
    stopLoss: 68200.0,
    takeProfit: 69500.0,
    riskRewardRatio: 3.33,
    status: 'Active',
    timestamp: '2024-05-21T10:30:00Z',
    confluence: {
      marketStructureBreak: true,
      liquiditySweep: true,
      displacement: true,
      orderBlock: true,
      premiumDiscount: true,
    },
  },
  {
    id: '2',
    pair: 'ETHUSDT',
    direction: 'SELL',
    timeframe: '1h',
    entry: 3800.0,
    stopLoss: 3850.0,
    takeProfit: 3600.0,
    riskRewardRatio: 4.0,
    status: 'Pending',
    timestamp: '2024-05-21T09:00:00Z',
    confluence: {
      marketStructureBreak: true,
      liquiditySweep: true,
      displacement: true,
      orderBlock: true,
      premiumDiscount: true,
    },
  },
];

export const historicalSignals: HistoricalSignal[] = [
  {
    id: 'hist-1',
    pair: 'BTCUSDT',
    timeframe: '15m',
    direction: 'BUY',
    entry: 67100.0,
    outcome: 'TP Hit',
    riskRewardRatio: 3.0,
    date: '2024-05-20',
  },
  {
    id: 'hist-2',
    pair: 'ETHUSDT',
    timeframe: '1h',
    direction: 'SELL',
    entry: 3900.0,
    outcome: 'SL Hit',
    riskRewardRatio: 2.5,
    date: '2024-05-20',
  },
  {
    id: 'hist-3',
    pair: 'SOLUSDT',
    timeframe: '15m',
    direction: 'BUY',
    entry: 175.0,
    outcome: 'TP Hit',
    riskRewardRatio: 5.0,
    date: '2024-05-19',
  },
  {
    id: 'hist-4',
    pair: 'BTCUSDT',
    timeframe: '1h',
    direction: 'SELL',
    entry: 69000.0,
    outcome: 'Breakeven',
    riskRewardRatio: 4.0,
    date: '2024-05-19',
  },
    {
    id: 'hist-5',
    pair: 'ADAUSDT',
    timeframe: '15m',
    direction: 'BUY',
    entry: 0.45,
    outcome: 'TP Hit',
    riskRewardRatio: 3.2,
    date: '2024-05-18',
  },
    {
    id: 'hist-6',
    pair: 'ETHUSDT',
    timeframe: '15m',
    direction: 'SELL',
    entry: 3750,
    outcome: 'SL Hit',
    riskRewardRatio: 2.0,
    date: '2024-05-18',
  },
];

export const performanceSummaryData: PerformanceSummaryData = {
    totalSignals: 248,
    winCount: 162,
    lossCount: 86,
    winRate: 65.3,
    averageRR: 3.1,
}

export const emptyActiveSignals: Signal[] = [];
