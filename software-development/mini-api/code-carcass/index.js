// ============================================================================
// Entry point — starts the HTTP server
// ============================================================================

const app = require('./src/app')
const config = require('./src/config/env')

app.listen(config.port, '0.0.0.0', () => {
  console.log(`🚀 API running on http://0.0.0.0:${config.port}`)
  console.log(`📖 Swagger UI at http://0.0.0.0:${config.port}/docs`)
})
