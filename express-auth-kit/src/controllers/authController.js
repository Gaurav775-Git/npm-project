const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { sendErrorResponse } = require('../utils/errors');

// Register a new user
const register = async (req, res) => {
    const { email, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await db.pool.query(
            'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id',
            [email, hashedPassword]
        );
        const userId = result.rows[0].id;
        const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({ success: true, message: 'User registered successfully', data: { token } });
    } catch (error) {
        sendErrorResponse(res, error);
    }
};

// Login a user
const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await db.pool.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(200).json({ success: true, message: 'Login successful', data: { token } });
    } catch (error) {
        sendErrorResponse(res, error);
    }
};

// Get current user data
const getMe = async (req, res) => {
    try {
        const result = await db.pool.query('SELECT id, email, created_at FROM users WHERE id = $1', [req.userId]);
        const user = result.rows[0];
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        sendErrorResponse(res, error);
    }
};

module.exports = {
    register,
    login,
    getMe,
};