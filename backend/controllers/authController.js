/**
 * authController.js
 * Handles login authentication and JWT issuance.
 */

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'student_portal_secret_key_2024';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '8h';

// ─── Hardcoded admin user (hash of "admin123") ───────────────────────────────
// To regenerate: require('bcryptjs').hashSync('admin123', 10)
const ADMIN_USER = {
    id: 1,
    username: 'admin',
    name: 'Administrator',
    // Generate fresh valid hash at startup for "admin123"
    password: bcrypt.hashSync('admin123', 10),
};

/**
 * POST /api/auth/login
 * Body: { username, password }
 */
const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ success: false, error: 'Username and password are required.' });
        }

        // Validate username
        if (username !== ADMIN_USER.username) {
            return res.status(401).json({ success: false, error: 'Invalid username or password.' });
        }

        // Validate password
        const isMatch = await bcrypt.compare(password, ADMIN_USER.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Invalid username or password.' });
        }

        // Issue JWT
        const token = jwt.sign(
            { id: ADMIN_USER.id, username: ADMIN_USER.username, name: ADMIN_USER.name },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES }
        );

        res.status(200).json({
            success: true,
            token,
            user: { id: ADMIN_USER.id, username: ADMIN_USER.username, name: ADMIN_USER.name },
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, error: 'Login failed. Please try again.' });
    }
};

/**
 * GET /api/auth/verify
 * Verifies the current token (used on page refresh).
 */
const verify = (req, res) => {
    res.status(200).json({ success: true, user: req.user });
};

module.exports = { login, verify };
