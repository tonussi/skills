---
name: mini-api
description: >
  Scaffold a minimal Express 5 REST API with JWT authentication, SQLite user
  store, Swagger auto-generated docs, and a layered project structure
  (config → middleware → routes → controllers → services).
---

# Mini API — Project Scaffold Skill

Use this skill to create a new Express REST API project that follows the
established TonussiLabs layered architecture.

## When to use

- Creating a **new** REST API from scratch
- Adding a backend to an existing repository that needs the same patterns

## Stack

| Layer     | Technology                                 |
| --------- | ------------------------------------------ |
| Runtime   | Node.js ≥ 20                               |
| Framework | Express 5                                  |
| Auth      | JWT (`jsonwebtoken`) + bcrypt (`bcryptjs`) |
| Database  | SQLite via `better-sqlite3`                |
| Docs      | Swagger UI + `swagger-autogen` (OpenAPI 3) |
| Env       | `dotenv`                                   |
| Dev       | `nodemon`                                  |

## Project Structure

```
<project-root>/
├── index.js                        # Entry point — starts HTTP server
├── package.json
├── .env.example
├── .gitignore
├── scripts/
│   └── create-user.js              # CLI helper: seed a user into SQLite
└── src/
    ├── app.js                      # Express app assembly (middleware, routes)
    ├── config/
    │   ├── env.js                  # Loads + validates env vars, exports config
    │   ├── database.js             # SQLite connection + table creation
    │   ├── swagger.js              # Swagger spec loader (requires swagger.json)
    │   └── swagger-autogen.js      # Swagger auto-generation script
    ├── middleware/
    │   ├── authenticate.js         # JWT bearer token verification
    │   └── errorHandler.js         # Global Express error handler
    ├── routes/
    │   └── auth.routes.js          # POST /api/auth/login (public)
    ├── controllers/                # Thin layer — extracts props, calls service
    │   └── (example controllers)
    └── services/                   # Business logic — returns { code, result }
        └── (example services)
```

## How to scaffold

1. **Copy** the entire contents of `code-carcass/` into the target project root.
2. **Customise** the following placeholders in the copied files:
   - In `package.json`: replace `"{{PROJECT_NAME}}"` with the project name,
     and `"{{PROJECT_DESCRIPTION}}"` with a short description.
   - In `src/config/swagger-autogen.js`: replace `"{{API_TITLE}}"` with the
     API display name and `"{{API_DESCRIPTION}}"` with a one-liner.
   - In `src/app.js`: replace `"{{API_TITLE}}"` with the same API title used
     in swagger-autogen. Add project-specific routes below the
     `// ── Auth-protected routes ──` comment.
   - In `index.js`: replace the `console.log` messages with the project name.
3. **Run** `npm install` to install dependencies.
4. **Copy** `.env.example` to `.env` and fill in `JWT_SECRET` with a strong
   random string.
5. **Create** the first user: `node scripts/create-user.js --email admin@example.com --password secret`
6. **Generate** Swagger: `npm run swagger`
7. **Start** dev server: `npm run dev`

## Architecture Conventions

### Route mounting order in `app.js`

```
1. Global middleware (cors, json)
2. Swagger UI (public)
3. Auth routes (public)           — /api/auth/*
4. Other public routes            — /api/health, etc.
5. app.use("/api", authenticate)  — JWT gate for everything below
6. Protected routes               — /api/*, requires valid JWT
7. Error handler (must be last)
```

### Controller pattern

Controllers are thin — they extract request props and delegate to a service:

```js
const myService = require('../services/myService')

async function doSomething(req, res) {
  const props = { id: req.params.id, body: req.body }
  const { code, result } = await myService.doSomething(props)
  res.status(code).json(result)
}

module.exports = { doSomething }
```

### Service pattern

Services contain business logic and always return `{ code, result }`:

```js
async function doSomething(props) {
  // ... business logic ...
  return {
    code: 200,
    result: { success: true, data: {/* ... */} },
  }
}

module.exports = { doSomething }
```

### Route pattern

Routes define swagger annotations inline and delegate to controllers:

```js
const express = require('express')
const myController = require('../controllers/myController')

const router = express.Router()

router.get('/', (req, res) => {
  // #swagger.tags = ['MyTag']
  // #swagger.summary = 'Describe what this does'
  myController.doSomething(req, res)
})

module.exports = router
```

### Swagger annotations

Use `swagger-autogen` inline comments inside route handlers:

- `// #swagger.tags = ['TagName']`
- `// #swagger.summary = 'Short summary'`
- `// #swagger.description = 'Longer description'`
- `// #swagger.security = []` (for public routes)
- `// #swagger.ignore = true` (hide from docs)
- `/* #swagger.requestBody = { ... } */` (request body schema)
- `/* #swagger.responses[200] = { ... } */` (response schema)

### Adding a new protected route

1. Create `src/services/myService.js` with the business logic
2. Create `src/controllers/myController.js` (thin delegation)
3. Create `src/routes/my.routes.js` with swagger annotations
4. In `src/app.js`, require and mount **below** `app.use("/api", authenticate)`:
   ```js
   app.use('/api/my-resource', myRouter)
   ```
5. Run `npm run swagger` to regenerate the spec

### Adding a new public route

Same steps, but mount **above** the `app.use("/api", authenticate)` line.

## CORS

- Non-production: `Access-Control-Allow-Origin: *` (enabled automatically)
- Production: no CORS headers (default-deny)
