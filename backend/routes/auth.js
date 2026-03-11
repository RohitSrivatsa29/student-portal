/**
 * auth.js (Routes)
 * Authentication endpoints
 */

const express = require('express');
const router = express.Router();
const { login, verify } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/auth/login   → authenticate and get token
router.post('/login', login);

// GET  /api/auth/verify  → verify token (protected)
router.get('/verify', protect, verify);

module.exports = router;
