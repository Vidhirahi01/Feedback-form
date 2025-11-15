import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { BarChart3, Star, ThumbsUp, ThumbsDown } from 'lucide-react';

export default function AnalyticsCards() {
  const [stats, setStats] = useState({ total: 0, average: 0, positive: 0, negative: 0 });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/feedback/stats');
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    window.addEventListener('feedback-submitted', fetchStats);
    return () => window.removeEventListener('feedback-submitted', fetchStats);
  }, []);

  const cardData = [
    {
      label: 'Total Feedbacks',
      value: stats.total,
      icon: BarChart3,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      borderColor: 'border-blue-200 dark:border-blue-800',
    },
    {
      label: 'Average Rating',
      value: stats.average.toFixed(2),
      icon: Star,
      color: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
    },
    {
      label: 'Positive (4+)',
      value: stats.positive,
      icon: ThumbsUp,
      color: 'bg-green-500/10 text-green-600 dark:text-green-400',
      borderColor: 'border-green-200 dark:border-green-800',
    },
    {
      label: 'Negative (<3)',
      value: stats.negative,
      icon: ThumbsDown,
      color: 'bg-red-500/10 text-red-600 dark:text-red-400',
      borderColor: 'border-red-200 dark:border-red-800',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {cardData.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card
            key={card.label}
            className={`shadow-md hover:shadow-lg transition-shadow border-2 ${card.borderColor}`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.label}
              </CardTitle>
              <div className={`p-2 rounded-lg ${card.color}`}>
                <Icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-2xl font-bold animate-pulse">...</div>
              ) : (
                <div className="text-3xl font-bold">{card.value}</div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
