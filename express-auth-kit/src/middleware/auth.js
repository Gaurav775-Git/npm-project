const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
const { sendError } = require('../utils/errors');

const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return sendError(res, 401, 'No token provided');
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return sendError(res, 401, 'Invalid or expired token');
        }

        req.userId = decoded.id;
        next();
    });
};

module.exports = { protect };