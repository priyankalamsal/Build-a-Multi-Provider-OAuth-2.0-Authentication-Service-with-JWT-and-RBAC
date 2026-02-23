# Multi-Provider OAuth 2.0 Authentication Service

A production-ready RESTful authentication service implementing:

- Local authentication (email/password)
- OAuth 2.0 social login (Google & GitHub)
- JWT access + refresh tokens
- Role-Based Access Control (RBAC)
- Docker containerized environment (Node.js + PostgreSQL + Redis)

---

## 🚀 Features

- User registration & login
- OAuth initiate & callback
- JWT session management
- Refresh token endpoint
- Protected profile endpoints
- Admin-only RBAC endpoint
- Database seeding
- Rate limiting for auth endpoints

---

## 🐳 Run with Docker

```bash
docker compose up --build
```

Services:

- `app` → API server
- `db` → PostgreSQL
- `cache` → Redis

API runs on:

```
http://localhost:8080
```

---

## 🔑 Environment Variables

See `.env.example`. Important variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret for signing access tokens |
| `JWT_REFRESH_SECRET` | Secret for signing refresh tokens |
| `GOOGLE_CLIENT_ID` | Google OAuth app client ID |
| `GITHUB_CLIENT_ID` | GitHub OAuth app client ID |

---

## 📡 API Endpoints

### Auth

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login with email/password |
| `POST` | `/api/auth/refresh` | Refresh access token |

### OAuth

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/auth/google` | Initiate Google OAuth flow |
| `GET` | `/api/auth/github` | Initiate GitHub OAuth flow |
| `GET` | `/api/auth/google/callback` | Google OAuth callback |
| `GET` | `/api/auth/github/callback` | GitHub OAuth callback |

### Users

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/users/me` | Get current user profile |
| `PATCH` | `/api/users/me` | Update current user profile |
| `GET` | `/api/users` | List all users (admin only) |

---

## 🗄 Database Schema

**Tables:**

- `users` — stores core user data and roles
- `auth_providers` — stores linked OAuth provider accounts

**Seed creates:**

- 1 admin user
- 1 regular user

---

## 🔐 RBAC

| Role | Permissions |
|---|---|
| `user` | Basic access (profile read/write) |
| `admin` | All user access + list all users |

---

## 🧪 Test Credentials

See `submission.json` for admin and regular user credentials.

---

## 📦 Tech Stack

- **Runtime:** Node.js / Express
- **Database:** PostgreSQL
- **Cache/Sessions:** Redis
- **Auth:** JWT (access + refresh tokens), Passport.js
- **Containerization:** Docker / Docker Compose