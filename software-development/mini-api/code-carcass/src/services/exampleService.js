// ============================================================================
// Example service — business logic, always returns { code, result }
// ============================================================================

async function list() {
  // Replace with real logic (e.g. database query)
  return {
    code: 200,
    result: {
      success: true,
      data: [],
    },
  }
}

async function create(props) {
  const { name } = props

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return {
      code: 400,
      result: {
        success: false,
        error: "A non-empty 'name' field is required.",
      },
    }
  }

  // Replace with real logic (e.g. database insert)
  return {
    code: 201,
    result: {
      success: true,
      data: { id: 1, name: name.trim() },
    },
  }
}

module.exports = { list, create }
