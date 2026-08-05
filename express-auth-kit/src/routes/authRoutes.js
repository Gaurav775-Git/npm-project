const express = require('express');
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /register - Register a new user
router.post('/register', authController.register);

// POST /login - Login an existing user
router.post('/login', authController.login);

// GET /me - Get current user data (protected route)
router.get('/me', auth.protect, authController.getMe);

module.exports = router;