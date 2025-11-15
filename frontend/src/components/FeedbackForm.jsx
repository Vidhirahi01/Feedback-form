import React, { useState } from 'react';
import { Box, Button, TextField, Typography, MenuItem, Alert, Stack, Paper } from '@mui/material';

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '', rating: 5 });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!form.name || !form.message) {
      setError('Name and message are required.');
      return;
    }
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error('Failed to submit feedback');
      setSuccess('Feedback submitted!');
      setForm({ name: '', email: '', message: '', rating: 5 });
      window.dispatchEvent(new Event('feedback-submitted'));
    } catch {
      setError('Submission failed.');
    }
  };

  return (
    <Paper elevation={3} sx={{ my: 4, p: 3, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" component="h2" gutterBottom>Submit Feedback</Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate autoComplete="off">
        <Stack spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}
          <TextField
            label="Name*"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            fullWidth
          />
          <TextField
            label="Message*"
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            multiline
            minRows={3}
            fullWidth
          />
          <TextField
            label="Rating"
            name="rating"
            value={form.rating}
            onChange={handleChange}
            select
            fullWidth
          >
            {[1,2,3,4,5].map(r => (
              <MenuItem key={r} value={r}>{r}</MenuItem>
            ))}
          </TextField>
          <Button type="submit" variant="contained" size="large">Submit</Button>
        </Stack>
      </Box>
    </Paper>
  );
}
