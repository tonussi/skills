// ============================================================================
// Swagger auto-generation script
// ============================================================================
// Run:  node src/config/swagger-autogen.js
// Produces: swagger.json (consumed by src/config/swagger.js at runtime)
// ============================================================================

const swaggerAutogen = require('swagger-autogen')({ openapi: '3.0.3' })

const doc = {
  info: {
    title: '{{API_TITLE}}',
    version: '1.0.0',
    description: '{{API_DESCRIPTION}}. ' + 'Authenticate via the **Authorize** button using your JWT token.',
  },
  host: null, // auto-detected at runtime
  schemes: ['http', 'https'],
  securityDefinitions: {
    BearerAuth: {
      type: 'http',
      scheme: 'bearer',
      description: 'Enter your JWT token as the bearer token.',
    },
  },
  security: [{ BearerAuth: [] }],
  tags: [{ name: 'Auth', description: 'Authentication' }],
  definitions: {
    ErrorResponse: {
      error: 'Description of the error',
    },
  },
}

const outputFile = './swagger-output.json'
const routes = ['./src/app.js']

swaggerAutogen(outputFile, routes, doc).then(() => {
  console.log('✅ swagger.json generated')
})
