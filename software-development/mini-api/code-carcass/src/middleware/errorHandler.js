/**
 * Global error-handling middleware.
 * Express recognises the 4-arg signature as an error handler.
 */
function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal Server Error'

  console.error(`[ERROR] ${statusCode} — ${message}`)
  if (err.stack && process.env.NODE_ENV === 'development') {
    console.error(err.stack)
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { details: err.stack }),
  })
}

module.exports = errorHandler
