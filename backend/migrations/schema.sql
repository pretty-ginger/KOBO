CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email text UNIQUE NOT NULL,
    password_hash text NOT NULL,
    account_type text NOT NULL DEFAULT 'individual',
    full_name text NOT NULL,
    created_at timestamptz DEFAULT now(),
)

CREATE TABLE accounts (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid REFERENCES users(id) ON DELETE CASCADE,
  name        text NOT NULL,
  type        text NOT NULL,
  currency    text DEFAULT 'NGN',
  balance     numeric(14,2) DEFAULT 0,
  created_at  timestamptz DEFAULT now()
);

CREATE TABLE categories (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid REFERENCES users(id) ON DELETE CASCADE,
  name        text NOT NULL,
  type        text NOT NULL,
  icon        text,
  color       text
);

CREATE TABLE transactions (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           uuid REFERENCES users(id) ON DELETE CASCADE,
  account_id        uuid REFERENCES accounts(id) ON DELETE SET NULL,
  category_id       uuid REFERENCES categories(id) ON DELETE SET NULL,
  type              text NOT NULL,
  amount            numeric(14,2) NOT NULL,
  description       text,
  transaction_date  date NOT NULL,
  is_recurring      boolean DEFAULT false,
  created_at        timestamptz DEFAULT now()
);

CREATE TABLE budgets (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid REFERENCES users(id) ON DELETE CASCADE,
  category_id   uuid REFERENCES categories(id) ON DELETE CASCADE,
  amount_limit  numeric(14,2) NOT NULL,
  period        text NOT NULL,
  start_date    date,
  end_date      date
);

CREATE TABLE savings_goals (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES users(id) ON DELETE CASCADE,
  name            text NOT NULL,
  target_amount   numeric(14,2) NOT NULL,
  current_amount  numeric(14,2) DEFAULT 0,
  target_date     date
);

CREATE TABLE reminders (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid REFERENCES users(id) ON DELETE CASCADE,
  type          text NOT NULL,
  message       text,
  frequency     text,
  next_trigger  timestamptz,
  is_active     boolean DEFAULT true
);