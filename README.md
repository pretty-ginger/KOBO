# Kobo

A full-stack personal finance dashboard for tracking income, expenses, budgets, and savings built for individuals and small businesses alike.

> *"Kobo" is the smallest unit of the Nigerian Naira, the idea being that every kobo counts.*

## Overview

Kobo pulls together every income stream, every deduction, and every expense into one place, with a visual dashboard, full transaction history, and category-based reporting. It's built as a monorepo with a separate backend API and frontend client.

## Features

- 🔐 Secure authentication (JWT + bcrypt password hashing)
- 💳 Multiple accounts per user (bank, cash, wallet, business)
- 🏷️ Custom, color-coded income/expense categories
- 📊 Visual dashboard — net balance, income vs. expenses, spending breakdown by category
- 📝 Full transaction history with create, edit, and delete
- 💰 Budget tracking per category
- 🎯 Savings goals
- ⏰ Reminders for recurring saving/spending

## Tech Stack

**Backend**
- Node.js + Express
- PostgreSQL (hosted on [Neon](https://neon.tech))
- JWT for authentication, bcrypt for password hashing
- `pg` for database queries

**Frontend**
- React (Vite)
- Tailwind CSS v4
- React Router for navigation
- Recharts for data visualization
- Axios for API requests

## Project Structure

```
kobo-project/
├── backend/          # Express API, PostgreSQL queries, auth
│   ├── config/        # Database connection
│   ├── controllers/   # Route logic
│   ├── middleware/     # Auth middleware
│   ├── routes/         # API route definitions
│   ├── migrations/     # SQL schema
│   └── app.js
│
└── frontend/         # React client
    └── src/
        ├── api/         # Axios calls to the backend
        ├── context/     # Auth context/state
        ├── pages/       # App screens (Dashboard, Transactions, etc.)
        └── components/  # Reusable UI pieces
```

## Getting Started

### Prerequisites
- Node.js installed
- A PostgreSQL database (e.g. a free [Neon](https://neon.tech) project)

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd kobo-project
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```
PORT=5000
DATABASE_URL=your_postgres_connection_string
JWT_SECRET=your_random_secret_string
```

Run the schema in `migrations/schema.sql` against your database (via your Postgres provider's SQL editor), then start the server:
```bash
npx nodemon app.js
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm run dev
```

Visit `http://localhost:5173` — the frontend expects the backend running at `http://localhost:5000`.

## API Overview

| Resource | Endpoints |
|---|---|
| Auth | `POST /api/auth/signup`, `POST /api/auth/login` |
| Accounts | `GET/POST /api/accounts`, `GET/PUT/DELETE /api/accounts/:id` |
| Categories | `GET/POST /api/categories`, `PUT/DELETE /api/categories/:id` |
| Transactions | `GET/POST /api/transactions`, `PUT/DELETE /api/transactions/:id` |
| Budgets | `GET/POST /api/budgets`, `PUT/DELETE /api/budgets/:id` |
| Savings Goals | `GET/POST /api/savings-goals`, `PUT/DELETE /api/savings-goals/:id` |
| Reminders | `GET/POST /api/reminders`, `PUT/DELETE /api/reminders/:id` |
| Reports | `GET /api/reports/summary`, `GET /api/reports/category-breakdown` |

All routes except `/api/auth/*` require a Bearer token from login/signup.

## Roadmap

- [ ] Budgets and Savings Goals frontend pages
- [ ] Reminders/notifications UI
- [ ] Business (multi-user) account support
- [ ] Deployment (backend + frontend live)

## Author

Built by Emmanuella as a full-stack portfolio project.