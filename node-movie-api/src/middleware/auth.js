const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-only-change-me';
const ISSUER = process.env.JWT_ISSUER || 'auth-demo';
const AUDIENCE = process.env.JWT_AUDIENCE || 'api-demo';

function getBearerToken(req) {
  const auth = req.headers['authorization'] || '';
  const [scheme, token] = auth.split(' ');
  if (scheme && scheme.toLowerCase() === 'bearer' && token) return token;
  return null;
}

function tokenRequired(req, res, next) {
  const token = getBearerToken(req);
  if (!token) return res.status(401).json({ error: 'Missing Bearer token' });

  jwt.verify(token, JWT_SECRET, {
    algorithms: ['HS256'],
    audience: AUDIENCE,
    issuer: ISSUER
  }, (err, decoded) => {
    if (err) return res.status(401).json({ error: 'Invalid token', detail: err.message });
    req.user = decoded; // contains sub, role, iat, exp, etc.
    next();
  });
}

function requireRole(...roles) {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!roles.includes(role)) {
      return res.status(403).json({ error: 'Forbidden', detail: `Requires role in ${roles}, but you have '${role}'` });
    }
    next();
  };
}

function signJwt({ sub, role, expiresIn = '15m' }) {
  const payload = { sub, role };
  return jwt.sign(payload, JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn,
    issuer: ISSUER,
    audience: AUDIENCE
  });
}

module.exports = { tokenRequired, requireRole, signJwt };
