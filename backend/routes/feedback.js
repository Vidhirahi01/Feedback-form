import express from 'express';
import Feedback from '../models/Feedback.js';

const router = express.Router();

// POST /api/feedback
router.post('/', async (req, res) => {
  const { name, email, message, rating } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: 'Name and message are required.' });
  }
  try {
    const feedback = new Feedback({ name, email, message, rating });
    await feedback.save();
    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// GET /api/feedback
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// GET /api/feedback/stats
router.get('/stats', async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    const total = feedbacks.length;
    const average = total > 0 
      ? feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) / total 
      : 0;
    const positive = feedbacks.filter(f => f.rating >= 4).length;
    const negative = feedbacks.filter(f => f.rating < 3).length;
    res.json({ total, average, positive, negative });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

export default router;
