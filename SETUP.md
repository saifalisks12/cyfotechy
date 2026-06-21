# Cyfotechy Website

A premium, production-grade AI company website built with Next.js 16, Framer Motion, and Tailwind CSS v4.

## Tech Stack

- **Next.js 16** — React framework with App Router
- **React 19** — Latest React
- **Framer Motion** — Animation library
- **Tailwind CSS v4** — Utility-first CSS
- **Resend** — Email service for contact forms
- **Lucide React** — Icon library

## Project Structure

```
app/
├── (site)/                 # Public-facing pages
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About page
│   ├── contact/page.tsx    # Contact page
│   ├── insights/           # Blog listing & detail pages
│   └── services/           # Services listing & detail pages
├── api/                    # API routes (contact, chatbot)
├── layout.tsx              # Root layout
├── globals.css             # Design tokens & base styles
├── error.tsx               # Error boundary
├── loading.tsx             # Loading state
├── not-found.tsx           # 404 page
├── sitemap.ts              # XML sitemap
└── robots.ts               # Robots.txt

components/
├── layout/                 # Navigation & Footer
├── sections/               # Home page sections
├── chatbot/                # Chatbot widget
└── ui/                     # Reusable UI primitives

data/                       # Local content files (no CMS)
├── site.ts                 # Site configuration
├── services.ts             # Service data
├── blog-posts.ts           # Blog content
├── testimonials.ts         # Testimonial data
├── team.ts                 # Team member data
├── faqs.ts                 # FAQ data
└── case-studies.ts         # Case study data

types/                      # TypeScript type definitions
lib/                        # Utility functions
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Required:
- `RESEND_API_KEY` — For contact form email
- `CONTACT_EMAIL` — Where form submissions are sent

## Build

```bash
npm run build
npm start
```
