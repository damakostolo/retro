# Retro Vault Portal

Fullstack diploma project on the topic: **"Web Portal for Cataloging and Providing Online Access to Retro Games"**.

## Overview

Retro Vault Portal is a modern fullstack web application for browsing a retro games catalog, filtering by platform/genre/year, searching, reading and publishing comments, maintaining a wishlist, and managing content through an admin panel.

## Tech Stack

### Frontend
- React
- React Router
- Axios
- Context API
- CSS Modules
- Vite

### Backend
- Node.js
- Express.js
- JWT authentication
- bcrypt
- express-validator
- dotenv
- cors
- Prisma ORM

### Database
- PostgreSQL

## Main Features

### Public / User
- Home page with hero, featured games, and searchable catalog
- Full catalog with backend-powered filtering, sorting, search, and pagination
- Game details page with screenshots, rating, metadata, comments, wishlist, and download link
- Registration and login with JWT
- Profile page with editable user data, wishlist, and personal comments

### Admin
- Dashboard with portal statistics
- CRUD for games
- CRUD for genres
- CRUD for platforms
- Comment moderation
- User list and deletion

## Roles

- `USER`
- `ADMIN`

## Project Structure

```text
retro/
├─ backend/
│  ├─ prisma/
│  │  ├─ migrations/0001_init/migration.sql
│  │  ├─ schema.prisma
│  │  └─ seed.js
│  ├─ src/
│  │  ├─ config/
│  │  ├─ controllers/
│  │  ├─ middleware/
│  │  ├─ routes/
│  │  ├─ services/
│  │  ├─ utils/
│  │  └─ validators/
│  └─ package.json
├─ frontend/
│  ├─ src/
│  │  ├─ components/
│  │  ├─ context/
│  │  ├─ hooks/
│  │  ├─ layouts/
│  │  ├─ pages/
│  │  ├─ routes/
│  │  ├─ services/
│  │  ├─ styles/
│  │  ├─ types/
│  │  └─ utils/
│  └─ package.json
├─ .env.example
├─ .gitignore
└─ package.json
```

## API Highlights

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Games
- `GET /api/games`
- `GET /api/games/:id`
- `GET /api/games/slug/:slug`
- `POST /api/games`
- `PUT /api/games/:id`
- `DELETE /api/games/:id`

### Genres / Platforms
- `GET /api/genres`
- `POST /api/genres`
- `PUT /api/genres/:id`
- `DELETE /api/genres/:id`
- `GET /api/platforms`
- `POST /api/platforms`
- `PUT /api/platforms/:id`
- `DELETE /api/platforms/:id`

### Comments / Wishlist / Users
- `GET /api/games/:id/comments`
- `POST /api/games/:id/comments`
- `PUT /api/comments/:id`
- `DELETE /api/comments/:id`
- `GET /api/comments` for admin moderation
- `GET /api/wishlist`
- `POST /api/wishlist/:gameId`
- `DELETE /api/wishlist/:gameId`
- `GET /api/users`
- `GET /api/users/:id`
- `DELETE /api/users/:id`

## Database

Prisma schema includes:
- `users`
- `games`
- `genres`
- `platforms`
- `comments`
- `wishlists`
- `game_genres`
- `game_platforms`

Additional details:
- `slug` for each game
- `screenshots` array for game gallery
- `featured` flag for popular games section
- many-to-many relations between games and genres/platforms

## Seed Data

Seed script creates:
- 19 retro games
- 7 genres
- 7 platforms
- 3 test users
- 1 admin
- sample comments
- sample wishlist entries

### Default Accounts

Admin:
- Email: `admin@retro.local`
- Password: `Admin123!`

Users:
- Email: `user1@retro.local`
- Password: `User123!`
- Email: `user2@retro.local`
- Password: `User123!`
- Email: `user3@retro.local`
- Password: `User123!`

## Run Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy env examples:

```bash
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

Or create them manually based on:
- [backend/.env.example](/D:/Project/retro/backend/.env.example)
- [frontend/.env.example](/D:/Project/retro/frontend/.env.example)

### 3. Create PostgreSQL database

Create an empty database, for example:

```sql
CREATE DATABASE retro_portal;
```

### 4. Generate Prisma client

```bash
npm run db:generate -w backend
```

### 5. Apply migrations

```bash
npm run db:migrate -w backend
```

If you want to inspect the generated SQL manually, see:
- [migration.sql](/D:/Project/retro/backend/prisma/migrations/0001_init/migration.sql)

### 6. Seed the database

```bash
npm run seed -w backend
```

### 7. Start the application

```bash
npm run dev
```

Application URLs:
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:5000/api](http://localhost:5000/api)

## Validation and Security

- Password hashing with `bcrypt`
- JWT payload contains `id`, `email`, `role`
- Protected user routes
- Protected admin routes
- express-validator request validation
- duplicate wishlist protection
- 401 / 403 / 404 / 409 handling
- password hash is never returned in API responses

## Verified During Setup

- `npm install`
- `npm run build`
- `npx prisma validate`
- `npx prisma generate`

## Notes

- Frontend and backend are organized as npm workspaces.
- The frontend uses `VITE_API_URL` to connect to the API.
- The backend expects PostgreSQL and Prisma migrations to be applied before runtime.
