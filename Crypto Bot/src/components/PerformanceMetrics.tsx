import React from 'react';
import { BarChart2, TrendingUp, Activity, DollarSign } from 'lucide-react';
import { PerformanceMetric } from '../types';

interface Props {
  performance: PerformanceMetric;
}

export function PerformanceMetrics({ performance }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <Activity className="w-8 h-8 text-blue-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Total Trades</p>
            <p className="text-2xl font-semibold">{performance.totalTrades}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <BarChart2 className="w-8 h-8 text-green-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Success Rate</p>
            <p className="text-2xl font-semibold">{performance.successRate}%</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <DollarSign className="w-8 h-8 text-yellow-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Profit/Loss</p>
            <p className="text-2xl font-semibold">
              ${performance.profitLoss.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <TrendingUp className="w-8 h-8 text-purple-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">ROI</p>
            <p className="text-2xl font-semibold">{performance.roi}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}