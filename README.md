# Enterprise URL Shortener

This project has a React + TypeScript frontend and a simple Go backend with PostgreSQL storage.

## Project folders

```text
src/       Frontend React code
backend/   Go API and PostgreSQL migration files
```

## 1. Setup PostgreSQL database

First make sure PostgreSQL is running.

On macOS with Homebrew:

```bash
brew services start postgresql
```

If your installed service name includes a version, use that instead:

```bash
brew services start postgresql@16
```

Then create the database and user.

From the `backend` folder, you can run the setup script:

```bash
chmod +x scripts/setup_database.sh
./scripts/setup_database.sh
```

Or run the SQL manually:

```sql
CREATE DATABASE shortener_db;
CREATE USER shortener_user WITH PASSWORD 'shortener_password';
GRANT ALL PRIVILEGES ON DATABASE shortener_db TO shortener_user;
```

Connect to `shortener_db` and run:

```sql
GRANT ALL ON SCHEMA public TO shortener_user;
```

Test the connection:

```bash
psql "postgres://shortener_user:shortener_password@localhost:5432/shortener_db?sslmode=disable"
```

## 2. Run backend migration

Install `go-migrate`, then from the `backend` folder run:

```bash
export DATABASE_URL="postgres://shortener_user:shortener_password@localhost:5432/shortener_db?sslmode=disable"
migrate -path migrations -database "$DATABASE_URL" up
```

To undo the migration:

```bash
migrate -path migrations -database "$DATABASE_URL" down
```

## 3. Run backend

From the `backend` folder:

```bash
export PORT=8080
export DATABASE_URL="postgres://shortener_user:shortener_password@localhost:5432/shortener_db?sslmode=disable"
export JWT_SECRET="change-this-secret"
export FRONTEND_ORIGIN="http://localhost:5173"
go mod tidy
go run ./cmd/server
```

The backend runs at:

```text
http://localhost:8080
```

## 4. Run frontend

From the project root:

```bash
npm install
npm run dev
```

After the server starts, open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

The frontend reads the backend URL from:

```text
VITE_API_URL=http://localhost:8080
```

## Demo login

```text
Email: admin@example.com
Password: password
```

## What the app does

- Shows a simple login screen connected to the Go backend.
- Lets an admin create a short link with a title, long URL, custom alias, and expiry date.
- Stores created links in PostgreSQL.
- Displays all created links from the backend.
- Shows simple analytics from stored click data.
- Shows a QR preview area for each selected short link.
- Tracks clicks through the backend redirect route.

## Current scope

This version keeps the backend and analytics simple. Distributed ID generation, Redis caching, advanced analytics, and production user management are intentionally not included right now.

## Project structure

```text
src/
  components/     Reusable UI sections
  api/            Backend API calls
  utils/          Small helper functions
  App.tsx         Main screen and local state
  main.tsx        React entry file
  styles.css      App styling using shadcn-like CSS variables

backend/
  cmd/server/     Go HTTP server
  migrations/     go-migrate PostgreSQL schema files
  README.md       Backend-only run instructions
```

## Build command

```bash
npm run build
```
