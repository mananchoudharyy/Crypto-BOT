import React, { useState, useEffect } from 'react';
import { Bot } from 'lucide-react';
import { CryptoTable } from './components/CryptoTable';
import { BotSignals } from './components/BotSignals';
import { PerformanceMetrics } from './components/PerformanceMetrics';
import { CryptoChart } from './components/CryptoChart';
import { Chatbot } from './components/Chatbot';
import { SentimentAnalysis } from './components/SentimentAnalysis';
import { PricePredictions } from './components/PricePrediction';
import { RiskManagement } from './components/RiskManagement';
import { mockCryptoData, mockBotSignals, mockPerformance, mockHistoricalData, mockSentimentData, mockPricePredictions, mockRiskMetrics } from './mockData';
import type { CryptoData, SentimentData, PricePrediction, RiskMetrics } from './types';

function App() {
  const [selectedCrypto, setSelectedCrypto] = useState<string>('BTC/USDT');
  const [cryptoData, setCryptoData] = useState<CryptoData[]>(mockCryptoData);
  const [sentiment, setSentiment] = useState<SentimentData>(mockSentimentData);
  const [predictions, setPredictions] = useState<PricePrediction[]>(mockPricePredictions);
  const [riskMetrics, setRiskMetrics] = useState<RiskMetrics>(mockRiskMetrics);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Simulate WebSocket connection for real-time price updates
  useEffect(() => {
    const priceUpdateInterval = setInterval(() => {
      setCryptoData(prevData => 
        prevData.map(crypto => {
          const randomChange = (Math.random() - 0.5) * 0.002; // 0.2% max change
          const newPrice = crypto.price * (1 + randomChange);
          const oldChange = crypto.change24h;
          const newChange = oldChange + (Math.random() - 0.5) * 0.1;
          
          return {
            ...crypto,
            price: newPrice,
            change24h: newChange,
            volume: crypto.volume * (1 + (Math.random() - 0.5) * 0.001),
          };
        })
      );
      setLastUpdate(new Date());
    }, 2000); // Update every 2 seconds

    return () => clearInterval(priceUpdateInterval);
  }, []);

  // Update sentiment analysis and predictions for selected crypto
  useEffect(() => {
    const updateMetrics = () => {
      // Update sentiment
      setSentiment(prev => ({
        ...prev,
        symbol: selectedCrypto,
        score: Math.min(1, Math.max(0, prev.score + (Math.random() - 0.5) * 0.1)),
        newsCount: prev.newsCount + Math.floor(Math.random() * 3),
        socialScore: Math.max(0, prev.socialScore + (Math.random() - 0.5)),
        redditMentions: prev.redditMentions + Math.floor(Math.random() * 5),
        twitterMentions: prev.twitterMentions + Math.floor(Math.random() * 10),
      }));

      // Update predictions
      const selectedCoin = cryptoData.find(c => c.symbol === selectedCrypto);
      if (selectedCoin) {
        setPredictions([
          {
            symbol: selectedCrypto,
            timeframe: '1h',
            predictedPrice: selectedCoin.price * (1 + (Math.random() - 0.4) * 0.02),
            confidence: 0.85 + (Math.random() - 0.5) * 0.1,
            trend: Math.random() > 0.4 ? 'bullish' : 'bearish'
          },
          {
            symbol: selectedCrypto,
            timeframe: '24h',
            predictedPrice: selectedCoin.price * (1 + (Math.random() - 0.3) * 0.05),
            confidence: 0.72 + (Math.random() - 0.5) * 0.1,
            trend: Math.random() > 0.5 ? 'bullish' : 'bearish'
          },
          {
            symbol: selectedCrypto,
            timeframe: '7d',
            predictedPrice: selectedCoin.price * (1 + (Math.random() - 0.2) * 0.1),
            confidence: 0.65 + (Math.random() - 0.5) * 0.1,
            trend: Math.random() > 0.6 ? 'bullish' : 'bearish'
          }
        ]);
      }

      // Update risk metrics
      setRiskMetrics(prev => ({
        ...prev,
        symbol: selectedCrypto,
        volatility: Math.max(0, Math.min(1, prev.volatility + (Math.random() - 0.5) * 0.05)),
        sharpeRatio: Math.max(0, prev.sharpeRatio + (Math.random() - 0.5) * 0.1),
        maxDrawdown: Math.max(0, Math.min(1, prev.maxDrawdown + (Math.random() - 0.5) * 0.02)),
        riskLevel: prev.volatility > 0.6 ? 'high' : prev.volatility > 0.3 ? 'medium' : 'low',
        correlationBTC: Math.max(-1, Math.min(1, prev.correlationBTC + (Math.random() - 0.5) * 0.05))
      }));
    };

    const metricsInterval = setInterval(updateMetrics, 5000); // Update metrics every 5 seconds
    updateMetrics(); // Initial update

    return () => clearInterval(metricsInterval);
  }, [selectedCrypto, cryptoData]);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Bot className="w-8 h-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">CryptoBot AI</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-500">
                Last update: {lastUpdate.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Market Overview</h1>
            <CryptoTable 
              data={cryptoData} 
              onSelectCrypto={(symbol) => setSelectedCrypto(symbol)}
              selectedCrypto={selectedCrypto}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Price Chart</h2>
              <CryptoChart 
                symbol={selectedCrypto} 
                historicalData={mockHistoricalData[selectedCrypto]} 
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Market Sentiment</h2>
              <SentimentAnalysis data={sentiment} />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Price Predictions</h2>
            <PricePredictions predictions={predictions} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Risk Analysis</h2>
              <RiskManagement metrics={riskMetrics} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Bot Performance</h2>
              <PerformanceMetrics performance={mockPerformance} />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Latest Signals</h2>
            <BotSignals signals={mockBotSignals} />
          </div>
        </div>
      </main>

      <Chatbot />
    </div>
  );
}

export default App;