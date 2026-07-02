# KaSar Tech — Official Website

**Version:** Phase 1 Complete  
**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion  
**Deployment:** Vercel  
**Database:** Supabase (PostgreSQL)

---

## Overview

The official website of KaSar Tech, a software product company building AI applications, SaaS platforms, automation testing solutions, and enterprise software. This repository contains the complete Phase 1 production website.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, RSC) |
| UI Library | React 19 |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion 11 |
| Database | Supabase (PostgreSQL + Auth + Storage) |
| Email | Resend |
| Icons | Lucide React |
| Hosting | Vercel |

---

## Project Structure

```
kasar-tech/
├── app/                        # Next.js App Router
│   ├── (marketing)/            # All public-facing pages
│   │   ├── page.tsx            # Homepage /
│   │   ├── about/              # /about
│   │   ├── services/           # /services + /services/[slug]
│   │   ├── products/           # /products + /products/[slug]
│   │   ├── case-studies/       # /case-studies + /case-studies/[slug]
│   │   ├── trust/              # /trust
│   │   ├── technologies/       # /technologies
│   │   ├── pricing/            # /pricing
│   │   ├── careers/            # /careers
│   │   ├── contact/            # /contact
│   │   ├── downloads/          # /downloads
│   │   ├── newsletter/         # /newsletter
│   │   └── roadmap/            # /roadmap
│   ├── api/                    # Edge API routes
│   │   ├── contact/route.ts    # Contact form handler
│   │   ├── subscribe/route.ts  # Newsletter subscription
│   │   ├── chat/route.ts       # KaSar AI chatbot
│   │   └── health/route.ts     # Health check
│   ├── globals.css             # Design tokens (light + dark)
│   ├── layout.tsx              # Root layout
│   ├── opengraph-image.tsx     # Dynamic OG image
│   ├── sitemap.ts              # Auto-generated sitemap
│   ├── robots.ts               # robots.txt
│   └── manifest.ts             # PWA manifest
│
├── components/
│   ├── ui/                     # Primitive components (Button, Card, Badge, …)
│   ├── layout/                 # Navbar, Footer, PageWrapper
│   ├── sections/               # Reusable page sections
│   ├── pages/                  # Page-specific components
│   ├── chatbot/                # KaSar AI chat widget
│   ├── seo/                    # JSON-LD structured data
│   └── providers/              # ThemeProvider, AnalyticsProvider
│
├── lib/
│   ├── data/                   # Static typed content (products, services, …)
│   ├── ai/                     # KaSar AI knowledge base + system prompt
│   ├── supabase/               # Supabase client (browser + server)
│   ├── motion/                 # Framer Motion variants + transitions
│   ├── validations/            # Zod schemas
│   ├── constants.ts            # Site-wide constants
│   ├── utils.ts                # Utility functions (cn, formatDate, …)
│   └── rate-limit.ts           # Edge-compatible rate limiter
│
├── types/
│   └── index.ts                # Shared TypeScript types
│
└── public/
    ├── images/                 # Product screenshots, team photos
    └── logos/                  # Technology logos (SVG)
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Fill in your values in .env.local, then:
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

See `.env.example` for the full list. Required variables:

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role (server only) |
| `RESEND_API_KEY` | Yes | Resend email API key |
| `RESEND_FROM_EMAIL` | Yes | Sending address |
| `RESEND_TO_FOUNDERS` | Yes | Founder notification email(s) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Full production URL |
| `CHATBOT_MODEL` | No | `claude-haiku-4-5` or `gpt-4o-mini` |
| `ANTHROPIC_API_KEY` | No | Required if using Claude |
| `OPENAI_API_KEY` | No | Required if using GPT |
| `NEXT_PUBLIC_GA4_ID` | No | Google Analytics 4 Measurement ID |

---

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Supabase Setup

Run the following SQL in your Supabase project to create the required tables:

```sql
-- Contact form submissions
CREATE TABLE contact_submissions (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at       timestamptz DEFAULT now() NOT NULL,
  full_name        text NOT NULL,
  email            text NOT NULL,
  phone            text,
  company          text,
  service_interest text,
  description      text NOT NULL,
  budget_range     text,
  referral_source  text,
  source_page      text,
  ip_hash          text,
  status           text DEFAULT 'new'
);
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "insert_only" ON contact_submissions FOR INSERT WITH CHECK (true);

-- Newsletter subscribers
CREATE TABLE newsletter_subscribers (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email        text UNIQUE NOT NULL,
  name         text,
  status       text DEFAULT 'active',
  source       text,
  confirmed_at timestamptz,
  created_at   timestamptz DEFAULT now() NOT NULL
);
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "insert_only" ON newsletter_subscribers FOR INSERT WITH CHECK (true);

-- AI chatbot leads
CREATE TABLE chat_leads (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email      text NOT NULL,
  name       text,
  context    text,
  session_id text,
  created_at timestamptz DEFAULT now() NOT NULL
);
ALTER TABLE chat_leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "insert_only" ON chat_leads FOR INSERT WITH CHECK (true);
```

---

## Deployment

Deploy to Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Set all environment variables in the Vercel dashboard before deploying to production.

---

## Phase 2 (Upcoming)

- Blog with MDX + 11 categories
- Client Portal (Supabase Auth)
- Admin Dashboard
- Full Supabase backend integration
- KaSar AI V2 (knowledge-base aware)
- Feature Request Portal
- Appointment Booking (Cal.com)

---

## Founders

- **Manoj Kumar Jena** — Founder & CEO
- **Bipul Jena** — Co-Founder

**Website:** [kasar.tech](https://kasar.tech)  
**Email:** hello@kasar.tech

---

© 2025 KaSar Tech. All rights reserved.
