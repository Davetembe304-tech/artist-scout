# ARTIST SCOUT

## Connecting Talent. Creating Opportunities.

### Professional Music Discovery & Scouting Platform

Artist Scout is a mobile-first, scalable platform designed to connect talented musicians with industry professionals. Unlike traditional social media, Artist Scout prioritizes **genuine talent over popularity**, using an intelligent discovery algorithm that helps undiscovered artists reach scouts, managers, and record labels.

---

## 🎯 Core Philosophy

**TALENT FIRST.**

Artists must be discovered because they are genuinely talented — not simply because they have followers or likes.

---

## 🎨 Brand Identity

- **Primary Colors**: Black, Gold, Silver, White
- **Experience**: Premium, Modern, Professional
- **Discovery Model**: TikTok-style vertical scrolling with professional talent evaluation

---

## 📱 Key Features

### For Artists
- ✅ Free account creation & basic profile
- ✅ Artist verification system
- ✅ R50/month Artist Pro subscription for music/video uploads
- ✅ Professional portfolio showcase
- ✅ Opportunity applications
- ✅ Direct messaging with verified scouts
- ✅ Build professional connections

### For Scouts
- ✅ Free account with limited discovery
- ✅ R100/month Scout Pro for full scouting tools
- ✅ Advanced talent discovery feed
- ✅ Search & filter by genre, location, skill
- ✅ Artist shortlisting
- ✅ Direct messaging with artists
- ✅ Post professional opportunities
- ✅ Talent evaluation & tracking

### For Admin/Staff
- ✅ Artist verification dashboard
- ✅ Scout verification system
- ✅ Content moderation
- ✅ Report management
- ✅ Subscription & payment tracking
- ✅ Platform analytics & insights
- ✅ Talent evaluation scoring

---

## 🏗️ Architecture

Artist Scout is built as a monorepo with the following structure:

```
artist-scout/
├── apps/
│   ├── web/                 # Next.js frontend (React)
│   └── api/                 # Node.js/Express backend
├── packages/
│   └── shared/              # Shared types & utilities
├── docs/                    # Documentation
└── README.md
```

### Tech Stack

**Frontend**
- React 18+
- Next.js 14+ (SSR, API routes)
- TypeScript
- Tailwind CSS
- React Query (data fetching)
- Socket.io (real-time messaging)
- Zustand (state management)

**Backend**
- Node.js + Express.js
- TypeScript
- PostgreSQL (primary database)
- Redis (caching, sessions)
- JWT (authentication)
- Stripe/Payfast (payment processing)
- AWS S3/Cloudinary (media storage)
- Bull (job queue)

**Infrastructure**
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- Environment-based configuration

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Yarn 3+
- Docker & Docker Compose (optional)
- PostgreSQL (or Docker)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Davetembe304-tech/artist-scout.git
cd artist-scout
```

2. Install dependencies:
```bash
yarn install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Start development servers:
```bash
yarn dev
```

The application will be available at:
- Frontend: http://localhost:3000
- API: http://localhost:3001

---

## 📊 Database Schema

Key tables:
- `users` - Base user account
- `artists` - Artist-specific profiles
- `scouts` - Scout-specific profiles
- `staff` - Admin/staff accounts
- `music` - Uploaded music/beats
- `videos` - Uploaded videos
- `genres` - Genre taxonomy
- `skills` - Artist skills
- `subscriptions` - Active subscriptions
- `payments` - Payment records
- `contact_requests` - Scout-to-artist requests
- `messages` - Direct messaging
- `opportunities` - Job postings
- `applications` - Opportunity applications
- `shortlists` - Scout shortlist items
- `reports` - User reports
- `talent_evaluations` - Staff evaluation scores
- `notifications` - User notifications

---

## 💰 Subscription Model

### Artist Pro - R50/month
- Unlock music uploads
- Unlock video uploads
- Showcase portfolio
- Apply for opportunities
- Receive scout messages (after acceptance)

### Scout Pro - R100/month
- Full artist discovery
- Advanced search & filtering
- Message artists (verified)
- Shortlist artists
- Post opportunities
- Access scouting dashboard

---

## 🔐 Security

- Role-based access control (RBAC)
- Backend authorization for all restricted actions
- Password hashing with bcrypt
- JWT authentication
- Secure payment processing (PCI compliant)
- Private artist data protection
- Rate limiting on APIs
- Account suspension system
- Audit logging

---

## 🎵 Supported Genres

Amapiano, Gqom, Maskandi, 3-Step, Afro House, Deep House, Soulful House, Kwaito, Afro Pop, Gospel, R&B, Hip-Hop, Rap, Trap, Jazz, Afrobeat, Dance, Pop, Rock, Reggae, Electronic, Classical, and more.

---

## 🤝 Contributing

Contribution guidelines coming soon.

---

## 📄 License

MIT License - See LICENSE file for details

---

## 📞 Support

For support, contact: support@artistscout.com

---

**Artist Scout** - TALENT FIRST. CONNECTING TALENT. CREATING OPPORTUNITIES.
