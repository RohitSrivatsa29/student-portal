/**
 * College Student Information Portal - Backend Server
 * Entry point for the Express API server
 */

const express = require('express');
const cors = require('cors');
const studentRoutes = require('./routes/students');
const authRoutes = require('./routes/auth');
const { protect } = require('./middleware/authMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// ─── Public Routes ────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);

// ─── Protected Routes ─────────────────────────────────────────────────────────
app.use('/api/students', protect, studentRoutes);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Student Portal API is running' });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`✅ Student Portal API running on http://localhost:${PORT}`);
  console.log(`🔒 /api/students is now protected — JWT required`);
});
