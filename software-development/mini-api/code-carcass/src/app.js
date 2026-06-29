// ============================================================================
// Express app — assembles middleware, swagger, and routes
// ============================================================================

const express = require('express')
const cors = require('cors')
const swaggerUi = require('swagger-ui-express')

const config = require('./config/env')
const swaggerSpec = require('./config/swagger-output')
const errorHandler = require('./middleware/errorHandler')
const authenticate = require('./middleware/authenticate')

const authRoutes = require('./routes/auth.routes')

// Initialise SQLite database (creates tables on first run)
require('./config/database')

const app = express()

// ── Middleware ──────────────────────────────────────────────────
if (config.nodeEnv !== 'production') {
  app.use(cors())
}
app.use(express.json())

// ── Swagger UI (public) ────────────────────────────────────────
app.use(
  '/docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  }),
)

// ── Auth (public) ──────────────────────────────────────────────
app.use('/api/auth', authRoutes)

// ── Public routes ──────────────────────────────────────────────
// Mount public routes here (e.g. health check)
// app.use("/api/health", healthRouter);

// ── Auth-protected routes ──────────────────────────────────────
app.use('/api', authenticate)
// Mount protected routes below this line
// app.use("/api/my-resource", myRouter);

// ── Root redirect ──────────────────────────────────────────────
app.get('/', (_req, res) => {
  // #swagger.ignore = true
  res.redirect('/docs')
})

// ── Error handler (must be last) ───────────────────────────────
app.use(errorHandler)

module.exports = app
