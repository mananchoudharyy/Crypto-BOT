import { CryptoData, BotSignal, PerformanceMetric, CryptoHistoricalData, SentimentData, PricePrediction, RiskMetrics } from './types';

// Helper function to generate historical data
const generateHistoricalData = (basePrice: number): CryptoHistoricalData[] => {
  const data: CryptoHistoricalData[] = [];
  const now = Date.now();
  for (let i = 0; i < 24; i++) {
    const timestamp = new Date(now - (23 - i) * 3600000).toISOString();
    const randomChange = (Math.random() - 0.5) * basePrice * 0.05;
    const price = basePrice + randomChange;
    data.push({ timestamp, price });
  }
  return data;
};

export const mockCryptoData: CryptoData[] = [
  // Major Cryptocurrencies
  {
    symbol: 'BTC/USDT',
    price: 63482.45,
    change24h: 2.34,
    volume: 24893456789,
    marketCap: 1234567890123,
  },
  {
    symbol: 'ETH/USDT',
    price: 3245.67,
    change24h: -1.23,
    volume: 12345678901,
    marketCap: 387654321098,
  },
  {
    symbol: 'BNB/USDT',
    price: 412.89,
    change24h: 0.45,
    volume: 2345678901,
    marketCap: 67890123456,
  },
  {
    symbol: 'SOL/USDT',
    price: 124.56,
    change24h: 5.67,
    volume: 1234567890,
    marketCap: 45678901234,
  },
  {
    symbol: 'ADA/USDT',
    price: 0.89,
    change24h: -2.45,
    volume: 987654321,
    marketCap: 23456789012,
  },
  // Layer 1 Blockchains
  {
    symbol: 'AVAX/USDT',
    price: 35.67,
    change24h: 3.21,
    volume: 567890123,
    marketCap: 12345678901,
  },
  {
    symbol: 'MATIC/USDT',
    price: 0.98,
    change24h: 1.23,
    volume: 456789012,
    marketCap: 9876543210,
  },
  {
    symbol: 'DOT/USDT',
    price: 7.89,
    change24h: -0.98,
    volume: 345678901,
    marketCap: 8765432109,
  },
  // DeFi Tokens
  {
    symbol: 'UNI/USDT',
    price: 7.23,
    change24h: 4.56,
    volume: 234567890,
    marketCap: 7654321098,
  },
  {
    symbol: 'AAVE/USDT',
    price: 89.45,
    change24h: -3.21,
    volume: 123456789,
    marketCap: 6543210987,
  },
  {
    symbol: 'MKR/USDT',
    price: 1234.56,
    change24h: 2.34,
    volume: 98765432,
    marketCap: 5432109876,
  },
  // Meme Coins
  {
    symbol: 'DOGE/USDT',
    price: 0.123,
    change24h: 15.67,
    volume: 987654321,
    marketCap: 4321098765,
  },
  {
    symbol: 'SHIB/USDT',
    price: 0.00001234,
    change24h: 8.90,
    volume: 876543210,
    marketCap: 3210987654,
  },
  // Gaming & Metaverse
  {
    symbol: 'AXS/USDT',
    price: 7.89,
    change24h: -4.56,
    volume: 765432109,
    marketCap: 2109876543,
  },
  {
    symbol: 'SAND/USDT',
    price: 0.45,
    change24h: 3.21,
    volume: 654321098,
    marketCap: 1098765432,
  },
  // Stablecoins
  {
    symbol: 'USDC/USDT',
    price: 1.001,
    change24h: 0.01,
    volume: 543210987,
    marketCap: 987654321,
  },
  {
    symbol: 'DAI/USDT',
    price: 0.999,
    change24h: -0.02,
    volume: 432109876,
    marketCap: 876543210,
  },
  // Exchange Tokens
  {
    symbol: 'CRO/USDT',
    price: 0.089,
    change24h: 1.23,
    volume: 321098765,
    marketCap: 765432109,
  },
  {
    symbol: 'FTT/USDT',
    price: 1.23,
    change24h: -5.67,
    volume: 210987654,
    marketCap: 654321098,
  },
  // Privacy Coins
  {
    symbol: 'XMR/USDT',
    price: 156.78,
    change24h: 2.34,
    volume: 109876543,
    marketCap: 543210987,
  },
  // Corporate Tokens
  {
    symbol: 'JIO/USDT',
    price: 0.75,
    change24h: 3.45,
    volume: 156789012,
    marketCap: 750000000,
  }
];

// Generate historical data for all cryptocurrencies
export const mockHistoricalData: Record<string, CryptoHistoricalData[]> = {};
mockCryptoData.forEach(crypto => {
  mockHistoricalData[crypto.symbol] = generateHistoricalData(crypto.price);
});

// Update bot signals with more variety
export const mockBotSignals: BotSignal[] = [
  {
    symbol: 'BTC/USDT',
    action: 'buy',
    confidence: 0.87,
    timestamp: new Date(Date.now() - 300000).toISOString(),
    predictedPrice: 64500,
  },
  {
    symbol: 'ETH/USDT',
    action: 'hold',
    confidence: 0.65,
    timestamp: new Date(Date.now() - 600000).toISOString(),
    predictedPrice: 3300,
  },
  {
    symbol: 'SOL/USDT',
    action: 'buy',
    confidence: 0.78,
    timestamp: new Date(Date.now() - 450000).toISOString(),
    predictedPrice: 130,
  },
  {
    symbol: 'AVAX/USDT',
    action: 'sell',
    confidence: 0.82,
    timestamp: new Date(Date.now() - 750000).toISOString(),
    predictedPrice: 34,
  },
  {
    symbol: 'DOGE/USDT',
    action: 'hold',
    confidence: 0.55,
    timestamp: new Date(Date.now() - 900000).toISOString(),
    predictedPrice: 0.125,
  },
  {
    symbol: 'JIO/USDT',
    action: 'buy',
    confidence: 0.76,
    timestamp: new Date(Date.now() - 450000).toISOString(),
    predictedPrice: 0.82,
  }
];

export const mockPerformance: PerformanceMetric = {
  totalTrades: 1247,
  successRate: 76.4,
  profitLoss: 234567.89,
  roi: 23.45,
};

export const mockSentimentData: SentimentData = {
  symbol: 'BTC/USDT',
  score: 0.72,
  newsCount: 342,
  socialScore: 8.4,
  redditMentions: 1243,
  twitterMentions: 5678
};

export const mockPricePredictions: PricePrediction[] = [
  {
    symbol: 'BTC/USDT',
    timeframe: '1h',
    predictedPrice: 64200,
    confidence: 0.85,
    trend: 'bullish'
  },
  {
    symbol: 'BTC/USDT',
    timeframe: '24h',
    predictedPrice: 65500,
    confidence: 0.72,
    trend: 'bullish'
  },
  {
    symbol: 'BTC/USDT',
    timeframe: '7d',
    predictedPrice: 68000,
    confidence: 0.65,
    trend: 'bullish'
  }
];

export const mockRiskMetrics: RiskMetrics = {
  symbol: 'BTC/USDT',
  volatility: 0.45,
  sharpeRatio: 1.8,
  maxDrawdown: 0.28,
  riskLevel: 'medium',
  correlationBTC: 1.0
};