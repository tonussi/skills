const jwt = require('jsonwebtoken')
const config = require('../config/env')

/**
 * JWT authentication middleware.
 * Verifies the Authorization bearer token as a valid JWT signed with JWT_SECRET.
 * On success, attaches the decoded payload to `req.user`.
 */
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Missing or malformed Authorization header. Expected: Bearer <jwt>',
    })
  }

  const token = authHeader.slice(7) // strip "Bearer "

  try {
    const decoded = jwt.verify(token, config.jwtSecret)
    req.user = decoded
    next()
  } catch (err) {
    const message = err.name === 'TokenExpiredError' ? 'Token has expired. Please log in again.' : 'Invalid token.'

    return res.status(401).json({
      success: false,
      error: message,
    })
  }
}

module.exports = authenticate
