import React from 'react';
import { TrendingUp, TrendingDown, MessageSquare, Twitter, Activity } from 'lucide-react';
import { SentimentData } from '../types';

interface Props {
  data: SentimentData;
}

export function SentimentAnalysis({ data }: Props) {
  const getSentimentColor = (score: number) => {
    if (score >= 0.6) return 'text-green-500';
    if (score <= 0.4) return 'text-red-500';
    return 'text-yellow-500';
  };

  const getSentimentIcon = (score: number) => {
    if (score >= 0.6) return <TrendingUp className="w-6 h-6" />;
    if (score <= 0.4) return <TrendingDown className="w-6 h-6" />;
    return <Activity className="w-6 h-6" />;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Market Sentiment Analysis</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Overall Sentiment</span>
          <div className={`flex items-center ${getSentimentColor(data.score)}`}>
            {getSentimentIcon(data.score)}
            <span className="ml-2">{(data.score * 100).toFixed(1)}%</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center text-blue-500 mb-2">
              <MessageSquare className="w-5 h-5 mr-2" />
              <span className="font-medium">Social Media</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Reddit Mentions</span>
                <span className="font-medium">{data.redditMentions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Twitter Mentions</span>
                <span className="font-medium">{data.twitterMentions}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center text-purple-500 mb-2">
              <Twitter className="w-5 h-5 mr-2" />
              <span className="font-medium">News Sentiment</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">News Count</span>
                <span className="font-medium">{data.newsCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Social Score</span>
                <span className="font-medium">{data.socialScore}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}