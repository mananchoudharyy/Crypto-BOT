import React from 'react';
import { Brain, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { BotSignal } from '../types';

interface Props {
  signals: BotSignal[];
}

export function BotSignals({ signals }: Props) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center mb-4">
        <Brain className="w-6 h-6 text-indigo-600 mr-2" />
        <h2 className="text-xl font-semibold">AI Trading Signals</h2>
      </div>
      <div className="space-y-4">
        {signals.map((signal) => (
          <div key={signal.symbol} className="border rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">{signal.symbol}</span>
              <div className={`flex items-center ${
                signal.action === 'buy' ? 'text-green-600' :
                signal.action === 'sell' ? 'text-red-600' :
                'text-yellow-600'
              }`}>
                {signal.action === 'buy' && <TrendingUp className="w-5 h-5 mr-1" />}
                {signal.action === 'sell' && <TrendingDown className="w-5 h-5 mr-1" />}
                {signal.action === 'hold' && <Minus className="w-5 h-5 mr-1" />}
                <span className="capitalize">{signal.action}</span>
              </div>
            </div>
            <div className="mt-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Confidence:</span>
                <span>{(signal.confidence * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Predicted Price:</span>
                <span>${signal.predictedPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Signal Time:</span>
                <span>{new Date(signal.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}