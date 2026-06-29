require('dotenv').config()

const REQUIRED_VARS = ['PORT', 'NODE_ENV', 'JWT_SECRET']

const OPTIONAL_VARS = []

function validateEnv() {
  const missing = REQUIRED_VARS.filter((key) => !process.env[key])
  if (missing.length > 0) {
    console.error(`\n❌  Missing required environment variables:\n   ${missing.join(', ')}\n`)
    console.error('   Copy .env.example → .env and fill in the values.\n')
    process.exit(1)
  }

  const warnings = OPTIONAL_VARS.filter((key) => !process.env[key])
  if (warnings.length > 0) {
    console.warn(`\n⚠️  Optional environment variables not set:\n   ${warnings.join(', ')}\n`)
  }
}

validateEnv()

const config = {
  port: parseInt(process.env.PORT, 10) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET,
}

module.exports = config
