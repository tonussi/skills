// ============================================================================
// Example controller — thin layer between route and service
// ============================================================================

const exampleService = require('../services/exampleService')

async function list(_req, res) {
  const { code, result } = await exampleService.list()
  res.status(code).json(result)
}

async function create(req, res) {
  const props = { name: req.body.name }
  const { code, result } = await exampleService.create(props)
  res.status(code).json(result)
}

module.exports = { list, create }
