# ✍️ Spray Scribe — AI Content Generation Platform

> Generate blogs, captions, YouTube descriptions, scripts, product copy, and code using AI — in seconds.

[![Next.js](https://img.shields.io/badge/Next.js_15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma)](https://prisma.io)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Groq AI](https://img.shields.io/badge/Groq_AI-F55036?style=flat-square)](https://groq.com)
[![STRIPE](https://img.shields.io/badge/STRIPE-02042B?style=flat-square&logo=STRIPE)](https://STRIPE.com)

---

## What it does

Spray Scribe is a full-stack SaaS with 6 AI content tools, a credit billing system, STRIPE payments, coupon codes, admin panel, and a revenue dashboard. Users pick a tool, fill a short form, and get polished, ready-to-use content.

---

## Tools

| Tool | Output |
|---|---|
| Blog Generator | Full SEO blog post with headings and CTA |
| Instagram Captions | Captions with emojis and hashtags |
| YouTube Description | 3000-char description + 30 SEO tags + 20 hashtags + timestamps |
| YouTube Script | Full video script with hook, body, and outro |
| Product Description | Conversion-focused copy with bullet features |
| Code Assistant | Clean code solution with step-by-step explanation |
| AI Chat | Freeform conversation with context memory |

---

## Feature highlights

**User dashboard**
- Live credit counter in sidebar, refreshes after every generation
- Content library — all generations saved, searchable, downloadable
- Generation history with view, re-use, and delete
- Upgrade flow: plan picker → STRIPE checkout → credits added instantly
- Coupon codes redeemable at checkout (percent off or bonus credits)
- Admin-sent notifications in the bell dropdown
- SEO quality score badge on every generation

**Admin panel**
- Revenue dashboard — MRR, ARR, conversion rate, top customers, transaction log
- User table — edit credits, change plan, gift credits, toggle admin role
- Coupon manager — create codes with expiry dates and max-use limits
- Promo banner system — site-wide announcement bar, one click to activate
- Plan & pricing editor — change prices and credit allocations from the UI
- AI prompt engine — edit the prompts behind every tool without code changes
- Notifications — broadcast to all users or message one specific user
- Activity logs, content hub, system settings

---

## Tech stack

| | |
|---|---|
| **Framework** | Next.js 15 App Router |
| **Language** | TypeScript |
| **Database** | SQLite (dev) · PostgreSQL (production) |
| **ORM** | Prisma |
| **Auth** | NextAuth v5 — Credentials + Google OAuth |
| **AI** | Groq API (Qwen / Llama 3) |
| **Payments** | STRIPE |
| **Styling** | Tailwind CSS · Framer Motion |
| **State** | Zustand |
| **File upload** | Cloudinary |

---

## Local setup

**1. Clone and install**

```bash
git clone https://github.com/RahulSharma-07/Spray-Scribe.git
cd Spray-Scribe
npm install --legacy-peer-deps
```

**2. Create `.env`**

```env
# App
NEXTAUTH_URL=http://localhost:3000
AUTH_SECRET=any-long-random-string

# Database (SQLite for local dev)
DATABASE_URL="file:./dev.db"

# Groq AI — get from https://console.groq.com
GROQ_API_KEY=your-groq-api-key
GROQ_MODEL=qwen/qwen3.8-27b

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# STRIPE — get from https://dashboard.STRIPE.com/app/keys
STRIPE_KEY_ID=rzp_test_xxxxxxxxxxxx
STRIPE_KEY_SECRET=your-STRIPE-secret

# Admin credentials
ADMIN_1_EMAIL=admin@example.com
ADMIN_1_PASSWORD=yourpassword
ADMIN_1_NAME=Super Admin
```

**3. Set up database and run**

```bash
npx prisma db push
npm run dev
```

App runs at `http://localhost:3000`

---

## Deploy to Vercel

1. Push to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Add all environment variables from `.env` in the Vercel project settings
4. Change `DATABASE_URL` to a PostgreSQL connection string
   - Free options: [Supabase](https://supabase.com) · [Neon](https://neon.tech)
5. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
6. Deploy — the build command `prisma generate && next build` runs automatically

> **Why PostgreSQL?** Vercel's filesystem is ephemeral — SQLite files are wiped on every deployment.

---

## Project layout

```
src/
├── app/
│   ├── (auth)/          # Login, Signup pages
│   ├── (dashboard)/     # Tools, dashboard, checkout, upgrade
│   ├── (marketing)/     # Landing page, pricing, features
│   ├── admin/           # Admin panel (dashboard, users, coupons...)
│   └── api/             # All API routes
├── components/
│   ├── admin/           # Admin-specific components
│   ├── layout/          # Navbar, Sidebar, Footer, NotificationCenter
│   └── tools/           # ToolLayout, MarkdownRenderer
├── lib/                 # Prisma, Groq, STRIPE singletons
├── store/               # Zustand state
└── types/               # TypeScript declarations
```

---

## Admin access

Set `ADMIN_1_EMAIL` and `ADMIN_1_PASSWORD` in your `.env`. On first login, the admin user is created in the database automatically. Navigate to `/admin/dashboard` to access the panel.

---

## License

MIT © [Rahul Sharma](https://github.com/RahulSharma-07)
