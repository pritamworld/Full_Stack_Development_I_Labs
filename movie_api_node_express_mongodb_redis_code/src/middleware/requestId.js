import crypto from "node:crypto";

// Middleware to assign a unique request ID to each incoming request
// It checks for an existing "x-request-id" header and uses it if present.
// Otherwise, it generates a new UUID and sets it in the response header.
export function requestId(req, res, next) {
  const id = req.get("x-request-id") || crypto.randomUUID();
  req.id = id;
  res.setHeader("x-request-id", id);
  next();
}
