# Deployment Guide - Artist Scout

## Infrastructure Requirements

### Production Stack
- **Frontend**: Vercel or Netlify
- **Backend**: Heroku or DigitalOcean
- **Database**: AWS RDS PostgreSQL
- **Cache**: Redis
- **Storage**: AWS S3 or Cloudinary
- **Payments**: Stripe or Payfast

## Environment Variables

Create `.env.production`:

```
DATABASE_URL=postgresql://user:password@host:5432/artist_scout
REDIS_URL=redis://host:6379
JWT_SECRET=very-long-random-secret-key
STRIPE_SECRET_KEY=sk_live_xxx
AWS_ACCESS_KEY_ID=xxx
AWS_SECRET_ACCESS_KEY=xxx
```

## Deployment Commands

```bash
# Build
yarn build

# Deploy API
git push heroku main

# Deploy Frontend
vercel --prod
```
