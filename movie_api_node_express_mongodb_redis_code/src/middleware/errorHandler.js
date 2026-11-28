export function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.statusCode || (err.name === "ValidationError" ? 400 : 500);
  res
    .status(status)
    .json({
      error: {
        message: status === 500 ? "Internal server error" : err.message,
        requestId: req.id,
      },
    });
}
