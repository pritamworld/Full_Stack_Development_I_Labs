/**
 * Node.js + Express + MongoDB (Mongoose)
 * JWT auth, HTTPS (self-signed), and simple IAM-style role checks
 */
require('dotenv').config();
const fs = require('node:fs');
const http = require("node:http");
const https = require("node:https");
const path = require("node:path");
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');
const { tokenRequired, requireRole } = require('./middleware/auth');

const authRoutes = require('./routes/auth');
const movieRoutes = require('./routes/movies');

const app = express();
app.use(express.json());
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(morgan('dev'));

// Root route
app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'Use POST /auth/login to obtain a JWT.' });
});

// Mount feature routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/movies', movieRoutes);

// Example admin-only route
app.route('/api/v1/secure-admin')
  .get(tokenRequired, requireRole('admin'), (req, res) => {
    res.json({ message: 'Admin-only data', user: req.user?.sub, role: req.user?.role });
  });

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

// ----- Start server (HTTP or HTTPS) -----
const PORT = process.env.PORT || 4000;
const CERT_PATH = process.env.CERT_PATH || path.resolve('cert.pem');
const KEY_PATH = process.env.KEY_PATH || path.resolve('key.pem');

async function start() {
  // Connect to Mongo
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/movies_db';
  await mongoose.connect(uri);
  console.log('MongoDB connected');

  // HTTPS if cert+key exist; otherwise HTTP
  if (fs.existsSync(CERT_PATH) && fs.existsSync(KEY_PATH)) {
    const options = { cert: fs.readFileSync(CERT_PATH), key: fs.readFileSync(KEY_PATH) };
    https.createServer(options, app).listen(PORT, () => {
      console.log(`HTTPS server running on https://localhost:${PORT}`);
    });
  } else {
    http.createServer(app).listen(PORT, () => {
      console.log(`HTTP server running on http://localhost:${PORT}`);
    });
  }
}

start().catch((e) => {
  console.error('Failed to start:', e);
  process.exit(1);
});
