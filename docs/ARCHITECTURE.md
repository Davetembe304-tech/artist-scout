# Artist Scout - Architecture Guide

## Project Structure

```
artist-scout/
├── apps/
│   ├── api/          # Backend (Node.js + Express)
│   └── web/          # Frontend (React + Next.js)
├── packages/
│   └── shared/       # Shared types & utilities
├── docs/             # Documentation
└── docker-compose.yml
```

## Tech Stack

### Backend
- Node.js + Express.js
- TypeScript
- PostgreSQL
- Redis
- JWT Authentication
- Bcrypt for passwords

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios

## Database Tables

- `users` - Base user account
- `artists` - Artist profiles
- `scouts` - Scout profiles
- `subscriptions` - Active subscriptions
- `music` - Music uploads
- `videos` - Video uploads
- `messages` - Direct messaging
- `opportunities` - Job postings
- `applications` - Opportunity applications
- `shortlists` - Scout shortlists
- `talent_evaluations` - Staff evaluations
- `reports` - User reports

## Authentication

1. User registers with email/password
2. Password hashed with bcrypt
3. JWT token issued
4. Token included in Authorization header
5. Backend verifies JWT on protected routes

## Authorization Rules

- **Free Artist**: Browse platform only
- **Artist Pro (R50/month)**: Upload music/videos, apply for opportunities
- **Free Scout**: Browse limited content
- **Scout Pro (R100/month)**: Message, search, shortlist, post opportunities
- **Admin/Staff**: Full platform access

## API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/verify

GET    /api/artists/:id
PUT    /api/artists/:id
GET    /api/artists/:id/music
GET    /api/artists/:id/videos

GET    /api/scouts/:id
PUT    /api/scouts/:id

POST   /api/uploads/music
POST   /api/uploads/video

GET    /api/discovery/feed
GET    /api/discovery/search

GET    /api/admin/stats
POST   /api/admin/verify-artist/:id
GET    /api/admin/reports
```

## Local Development

```bash
# Install dependencies
yarn install

# Start development servers
yarn dev

# Frontend: http://localhost:3000
# API: http://localhost:3001
```

## Using Docker

```bash
# Start all services
docker-compose up

# Access services
# Frontend: http://localhost:3000
# API: http://localhost:3001
# PostgreSQL: localhost:5432
# Redis: localhost:6379
```
