# StudentID-EventPulse

Complete EventPulse Event Management Backend API built from the supplied project brief.

## Features

- MVC architecture
- MongoDB + Mongoose
- User registration/login with bcrypt + JWT
- Admin/attendee role-based authorization
- Events CRUD
- Category population
- Category, city and date-range filters
- Pagination
- Sorting by date and registrations/popularity
- Text search across title and description
- Event registration, capacity enforcement and duplicate prevention
- Registration cancellation
- Socket.io event rooms and admin announcements
- Announcement persistence and history
- express-validator with HTTP 422 responses
- AppError + asyncHandler + central error middleware
- Jest + Supertest tests
- Swagger UI at `/api-docs`
- `/health` endpoint
- Postman Collection + shared Environment
- Vercel configuration

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and set:

```env
PORT=3000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
```

Seed the database:

```bash
npm run seed
```

Run development server:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

## Seed credentials

- Admin: `admin@eventpulse.com` / `123456`
- Attendee: `user@eventpulse.com` / `123456`

## Main endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Events
- `GET /api/events`
- `GET /api/events/:id`
- `POST /api/events` — admin
- `PATCH /api/events/:id` — admin
- `DELETE /api/events/:id` — admin

Examples:

```text
GET /api/events?category=CATEGORY_ID
GET /api/events?city=Cairo
GET /api/events?startDate=2026-10-01&endDate=2026-12-31
GET /api/events?page=2&limit=5
GET /api/events?sort=date&order=desc
GET /api/events?sort=registrations&order=desc
GET /api/events?search=technology
GET /api/events?city=Cairo&search=conference&page=1&limit=10
```

### Registrations
- `POST /api/registrations/events/:eventId`
- `GET /api/registrations/me`
- `DELETE /api/registrations/:id`

### Announcements
- `GET /api/events/:eventId/announcements`
- `POST /api/events/:eventId/announcements` — admin
- Socket.io events:
  - `join:event`
  - `announcement:send`
  - `announcement`

## Swagger

Open:

`http://localhost:3000/api-docs`

## Postman

Import:

- `postman/EventPulse.postman_collection.json`
- `postman/EventPulse.postman_environment.json`

## Deployment

The repository contains `vercel.json` and `api/index.js` for Vercel. Configure `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `NODE_ENV` in Vercel Environment Variables.

## Git workflow

Use Conventional Commits, for example:

```text
feat: add events api
feat: add registration capacity management
feat: add socket announcements
test: add events integration tests
docs: add swagger and postman documentation
```

The assignment requires the release tag `v1.0.0` and a Pull Request; those are repository actions and cannot be created inside this ZIP.
