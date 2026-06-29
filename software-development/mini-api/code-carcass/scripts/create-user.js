#!/usr/bin/env node

/**
 * Create a user in the local SQLite database.
 *
 * Usage:
 *   node scripts/create-user.js --email email@example.com --password secret
 *   node scripts/create-user.js              # uses built-in defaults below
 */

const path = require('path')

// Load .env so DATABASE_PATH and other vars resolve correctly
require('dotenv').config({ path: path.join(__dirname, '..', '.env') })

const bcrypt = require('bcryptjs')
const db = require('../src/config/database')

// ── Parse CLI args ─────────────────────────────────────────────
const args = process.argv.slice(2)

function getArg(flag, fallback) {
  const idx = args.indexOf(flag)
  if (idx !== -1 && args[idx + 1]) return args[idx + 1]
  return fallback
}

const email = getArg('--email', 'admin@example.com')
const password = getArg('--password', 'changeme')

// ── Insert user ────────────────────────────────────────────────
const SALT_ROUNDS = 10
const hash = bcrypt.hashSync(password, SALT_ROUNDS)

try {
  const stmt = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)')
  const info = stmt.run(email, hash)

  console.log(`✅  User created successfully`)
  console.log(`    id:    ${info.lastInsertRowid}`)
  console.log(`    email: ${email}`)
} catch (err) {
  if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
    console.error(`❌  User with email "${email}" already exists.`)
    process.exit(1)
  }
  throw err
}
