import React from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackTable from './components/FeedbackTable';
import AnalyticsCards from './components/AnalyticsCards';
import { Container, Typography, Box, CssBaseline } from '@mui/material';

export default function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom color="primary">
            Feedback Dashboard
          </Typography>
        </Box>
        <AnalyticsCards />
        <FeedbackForm />
        <FeedbackTable />
      </Container>
    </>
  );
}
