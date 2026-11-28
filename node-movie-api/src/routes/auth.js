const express = require('express');
const router = express.Router();
const { signJwt } = require('../middleware/auth');

// Demo users (replace with DB/IdP in real life)
const USERS = {
  alice: { password: 'alicepw', role: 'user' },
  admin: { password: 'adminpw', role: 'admin' }
};

/**
 * POST /auth/login
 * Body: { "username": "...", "password": "..." }
 * Returns: { "access_token": "...", "token_type": "Bearer", "expires_in": 900 }
 */
router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const record = USERS[username];
  if (!record || record.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = signJwt({ sub: username, role: record.role, expiresIn: '15m' });
  res.json({ access_token: token, token_type: 'Bearer', expires_in: 900 });
});

module.exports = router;
