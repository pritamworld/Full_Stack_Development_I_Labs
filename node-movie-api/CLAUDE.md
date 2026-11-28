# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Course lab (Node.js port of a Flask example): Express 4 + MongoDB (Mongoose 8) movie CRUD API with JWT auth, optional self-signed HTTPS, and IAM-style role checks (`admin` vs `user`). CommonJS modules throughout.

## Commands

```bash
npm install
cp .env.example .env   # MONGO_URI, JWT_SECRET/ISSUER/AUDIENCE, PORT (4000), CERT_PATH/KEY_PATH, CORS_ORIGIN
npm start              # node src/server.js
npm run dev            # nodemon src/server.js

# Optional dev HTTPS: if cert.pem + key.pem exist (project root, or CERT_PATH/KEY_PATH), the server uses HTTPS
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes
```

There is no test suite, linter, or build step. A running MongoDB is required — `start()` awaits `mongoose.connect` before listening and exits on failure. Verify changes manually with curl (use `-k` for the self-signed cert); README.md has the full login/CRUD curl examples.

## Architecture

- `src/server.js` — wires middleware (json, helmet, cors, morgan), mounts `/api/v1/auth` and `/api/v1/movies`, defines the inline admin-only `GET /api/v1/secure-admin`, a global error handler, then connects to Mongo and picks HTTP vs HTTPS based on whether the cert/key files exist.
- `src/middleware/auth.js` — single source of auth logic: `signJwt` (HS256, 15m, with issuer/audience), `tokenRequired` (verifies Bearer token and sets `req.user` = `{ sub, role, ... }`), and `requireRole(...roles)` (403 unless `req.user.role` matches). `requireRole` must run after `tokenRequired`. Issuer/audience defaults must stay in sync between signing and verifying (both read from the same env vars).
- `src/routes/auth.js` — `POST /login` against a hardcoded in-memory `USERS` map (`admin/adminpw` → admin, `alice/alicepw` → user); plaintext passwords by design for the lab.
- `src/routes/movies.js` — `router.use(tokenRequired)` protects every movie route; reads are open to any authenticated role, while POST/PUT/DELETE add `requireRole('admin')`. Request bodies are passed straight to Mongoose, so validation lives in the schema (`src/models/Movie.js`; updates use `runValidators: true`).
- `data/movies.json` — sample seed data; nothing in the code loads it (import manually, e.g. `mongoimport --jsonArray`).

## Gotchas

- Express 4 does not forward rejected promises from async handlers to the error middleware. Mongoose errors in `routes/movies.js` (e.g. a malformed `:id` → `CastError`, or a validation failure) become unhandled rejections and the request hangs, unless you add try/catch or `next(err)`.
- The root route message says `POST /auth/login`, but the real path is `/api/v1/auth/login`.
