import React from 'react';
import { Shield, TrendingUp, Percent, AlertTriangle } from 'lucide-react';
import { RiskMetrics } from '../types';

interface Props {
  metrics: RiskMetrics;
}

export function RiskManagement({ metrics }: Props) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-green-500';
      case 'medium':
        return 'text-yellow-500';
      case 'high':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center mb-4">
        <Shield className="w-6 h-6 text-indigo-600 mr-2" />
        <h3 className="text-lg font-semibold">Risk Analysis</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="space-y-4">
            <div>
              <span className="text-sm text-gray-600">Risk Level</span>
              <div className={`text-lg font-semibold ${getRiskColor(metrics.riskLevel)} capitalize`}>
                {metrics.riskLevel}
              </div>
            </div>
            <div>
              <span className="text-sm text-gray-600">Volatility</span>
              <div className="text-lg font-semibold">
                {(metrics.volatility * 100).toFixed(2)}%
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="space-y-4">
            <div>
              <span className="text-sm text-gray-600">Sharpe Ratio</span>
              <div className="text-lg font-semibold">{metrics.sharpeRatio.toFixed(2)}</div>
            </div>
            <div>
              <span className="text-sm text-gray-600">Max Drawdown</span>
              <div className="text-lg font-semibold text-red-500">
                {(metrics.maxDrawdown * 100).toFixed(2)}%
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center mb-2">
          <TrendingUp className="w-5 h-5 text-blue-500 mr-2" />
          <span className="font-medium">BTC Correlation</span>
        </div>
        <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-500 h-full transition-all duration-300"
            style={{ width: `${Math.abs(metrics.correlationBTC) * 100}%` }}
          />
        </div>
        <div className="mt-1 text-sm text-gray-600">
          Correlation: {(metrics.correlationBTC * 100).toFixed(1)}%
        </div>
      </div>

      <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
        <div className="flex items-center text-yellow-800">
          <AlertTriangle className="w-5 h-5 mr-2" />
          <span className="text-sm font-medium">Risk Management Tips</span>
        </div>
        <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside">
          <li>Consider diversifying your portfolio</li>
          <li>Set stop-loss orders to limit potential losses</li>
          <li>Never invest more than you can afford to lose</li>
        </ul>
      </div>
    </div>
  );
}