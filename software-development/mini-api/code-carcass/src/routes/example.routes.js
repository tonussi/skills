// ============================================================================
// Example route — replace with your own
// ============================================================================

const express = require('express')
const exampleController = require('../controllers/exampleController')

const router = express.Router()

router.get('/', (req, res) => {
  // #swagger.tags = ['Example']
  // #swagger.summary = 'Get all examples'
  // #swagger.description = 'Returns a list of example items.'
  exampleController.list(req, res)
})

router.post('/', (req, res) => {
  // #swagger.tags = ['Example']
  // #swagger.summary = 'Create an example'
  // #swagger.description = 'Creates a new example item.'
  /* #swagger.requestBody = {
       required: true,
       content: {
         "application/json": {
           schema: {
             type: "object",
             required: ["name"],
             properties: {
               name: { type: "string", example: "My Item" }
             }
           }
         }
       }
     }
  */
  exampleController.create(req, res)
})

module.exports = router
