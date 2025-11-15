import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';

export default function AnalyticsCards() {
  const [stats, setStats] = useState({ total: 0, average: 0, positive: 0, negative: 0 });

  const fetchStats = async () => {
    const res = await fetch('/api/feedback/stats');
    const data = await res.json();
    setStats(data);
  };

  useEffect(() => {
    fetchStats();
    window.addEventListener('feedback-submitted', fetchStats);
    return () => window.removeEventListener('feedback-submitted', fetchStats);
  }, []);

  const cardData = [
    { label: 'Total Feedbacks', value: stats.total },
    { label: 'Average Rating', value: stats.average.toFixed(2) },
    { label: 'Positive (4+)', value: stats.positive },
    { label: 'Negative (<3)', value: stats.negative },
  ];

  return (
    <Grid container spacing={2} sx={{ my: 2 }}>
      {cardData.map((card, idx) => (
        <Grid item xs={12} sm={6} md={3} key={card.label}>
          <Card elevation={4} sx={{ bgcolor: idx === 1 ? '#e3f2fd' : idx === 2 ? '#e8f5e9' : idx === 3 ? '#ffebee' : '#f5f5f5' }}>
            <CardContent>
              <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                {card.label}
              </Typography>
              <Typography variant="h5" component="div">
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
