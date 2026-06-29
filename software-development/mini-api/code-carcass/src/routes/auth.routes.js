const { Router } = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const db = require('../config/database')
const config = require('../config/env')

const router = Router()

router.post('/login', (req, res) => {
  // #swagger.tags = ['Auth']
  // #swagger.summary = 'Authenticate and receive a JWT token'
  // #swagger.description = 'Validates email + password against the local SQLite user store and returns a signed JWT.'
  /* #swagger.requestBody = {
       required: true,
       content: {
         "application/json": {
           schema: {
             type: "object",
             required: ["email", "password"],
             properties: {
               email:    { type: "string", example: "email@example.com" },
               password: { type: "string", example: "123" }
             }
           }
         }
       }
     }
  */
  /* #swagger.responses[200] = {
       description: 'Login successful — returns JWT token',
       content: {
         "application/json": {
           schema: {
             type: "object",
             properties: {
               success: { type: "boolean", example: true },
               token:   { type: "string" }
             }
           }
         }
       }
     }
  */
  /* #swagger.responses[401] = {
       description: 'Invalid credentials',
       content: {
         "application/json": {
           schema: { $ref: "#/definitions/ErrorResponse" }
         }
       }
     }
  */

  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: 'Email and password are required.',
    })
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)

  if (!user) {
    return res.status(401).json({
      success: false,
      error: 'Invalid email or password.',
    })
  }

  const valid = bcrypt.compareSync(password, user.password)

  if (!valid) {
    return res.status(401).json({
      success: false,
      error: 'Invalid email or password.',
    })
  }

  const token = jwt.sign({ id: user.id, email: user.email }, config.jwtSecret, { expiresIn: '24h' })

  return res.json({
    success: true,
    token,
  })
})

module.exports = router
