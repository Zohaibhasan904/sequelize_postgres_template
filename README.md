# MoreApp Backend (Express + Sequelize + PostgreSQL)

This repository is a minimal ready-to-run starter for a Node/Express backend using Sequelize (Postgres) with a standard project structure.

Features
- Express app with standard middleware (helmet, cors, rate limiting)
- Sequelize models, migrations and seeders (Postgres)
- Authentication controllers (register/login) using bcrypt + JWT
- Authorization middleware (role-based)
- Global error handling and 404 handler
- Tests with Jest and Supertest (basic input validation tests)

Quick start

1. Copy `.env.example` to `.env` and update values (DATABASE_URL, JWT_SECRET, PORT)

```bash
cp .env.example .env
# Edit .env
```

2. Install dependencies

```bash
npm install
```

3. Create DB and run migrations

Make sure your Postgres server is running and DATABASE_URL in `.env` is set.

```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

4. Start server

```bash
npm run dev
```

5. Run tests

```bash
npm test
```

Files and structure
See `src/` for controllers, models, routes, middleware and utilities.

If you want more features (refresh tokens, email delivery, user avatar uploads, pagination, validations), tell me which ones and I'll wire them in.
