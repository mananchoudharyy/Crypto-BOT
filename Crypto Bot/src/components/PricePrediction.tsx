import React from 'react';
import { TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react';
import { PricePrediction } from '../types';

interface Props {
  predictions: PricePrediction[];
}

export function PricePredictions({ predictions }: Props) {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'bullish':
        return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'bearish':
        return <TrendingDown className="w-5 h-5 text-red-500" />;
      default:
        return <Minus className="w-5 h-5 text-yellow-500" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Price Predictions</h3>
      <div className="space-y-4">
        {predictions.map((prediction) => (
          <div key={`${prediction.symbol}-${prediction.timeframe}`} className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">{prediction.symbol}</span>
              <span className="text-sm text-gray-500">{prediction.timeframe} forecast</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <span className="text-sm text-gray-600">Predicted Price</span>
                <div className="font-semibold">${prediction.predictedPrice.toLocaleString()}</div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Confidence</span>
                <div className="font-semibold">{(prediction.confidence * 100).toFixed(1)}%</div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Trend</span>
                <div className="flex items-center">
                  {getTrendIcon(prediction.trend)}
                  <span className="ml-1 capitalize">{prediction.trend}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center text-sm text-gray-500">
        <AlertTriangle className="w-4 h-4 mr-2" />
        <span>Predictions are based on historical data and market indicators. Past performance does not guarantee future results.</span>
      </div>
    </div>
  );
}