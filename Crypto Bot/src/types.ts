export interface CryptoData {
  symbol: string;
  price: number;
  change24h: number;
  volume: number;
  marketCap: number;
}

export interface BotSignal {
  symbol: string;
  action: 'buy' | 'sell' | 'hold';
  confidence: number;
  timestamp: string;
  predictedPrice: number;
}

export interface PerformanceMetric {
  totalTrades: number;
  successRate: number;
  profitLoss: number;
  roi: number;
}

export interface CryptoHistoricalData {
  timestamp: string;
  price: number;
}

export interface SentimentData {
  symbol: string;
  score: number;
  newsCount: number;
  socialScore: number;
  redditMentions: number;
  twitterMentions: number;
}

export interface PricePrediction {
  symbol: string;
  timeframe: '1h' | '24h' | '7d';
  predictedPrice: number;
  confidence: number;
  trend: 'bullish' | 'bearish' | 'neutral';
}

export interface RiskMetrics {
  symbol: string;
  volatility: number;
  sharpeRatio: number;
  maxDrawdown: number;
  riskLevel: 'low' | 'medium' | 'high';
  correlationBTC: number;
}