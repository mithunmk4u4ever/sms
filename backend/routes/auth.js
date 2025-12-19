const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Admin registers users (in production, restrict registration)
router.post('/register', register);
router.post('/login', login);

module.exports = router;
