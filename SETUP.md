# Cyfotechy Website Setup Guide

## Overview
This is a modern creative agency website built with Next.js 16, Framer Motion, Sanity CMS, and Resend for email.

## Project Structure

```
app/
├── layout.tsx              # Root layout with navigation & footer
├── page.tsx                # Home page
├── services/page.tsx       # Services page
├── about/page.tsx          # About page
├── blog/
│   ├── page.tsx           # Blog listing
│   └── [slug]/page.tsx    # Individual blog posts
├── contact/page.tsx        # Contact page
└── actions/
    └── send-email.ts      # Server action for email sending

components/
├── navigation.tsx         # Main navigation component
├── footer.tsx            # Footer component
├── hero.tsx              # Hero section for home page
├── services-preview.tsx  # Services preview section
├── testimonials.tsx      # Testimonials section
├── cta-section.tsx      # Call-to-action section
├── contact-form.tsx     # Contact form with validation
├── page-transition.tsx  # Page transition animations
├── scroll-reveal.tsx    # Scroll reveal animations
└── hover-card.tsx       # Hover card animation wrapper

sanity/
├── client.ts           # Sanity client configuration
└── schemaTypes/        # All Sanity schema definitions
    ├── index.ts
    ├── page.ts
    ├── service.ts
    ├── about.ts
    ├── team.ts
    ├── testimonial.ts
    └── blogPost.ts
```

## Setup Instructions

### 1. Environment Variables
Copy `.env.example` to `.env.local` and fill in your configuration:

```bash
cp .env.example .env.local
```

You'll need:
- **Sanity CMS**: Create a project at https://www.sanity.io and get your Project ID
- **Resend API Key**: Get your API key from https://resend.com
- **Contact Email**: Set your receiving email for contact form submissions

### 2. Install Dependencies
All dependencies are already installed. To reinstall:

```bash
pnpm install
```

### 3. Sanity CMS Setup
The Sanity schemas are already configured. To use the Sanity Studio:

```bash
pnpm sanity dev
```

This will start the Sanity Studio at http://localhost:3333

### 4. Start Development Server

```bash
pnpm dev
```

Navigate to http://localhost:3000

## Features

### Modern Design
- Professional, clean aesthetic with smooth animations
- Dark mode support with carefully chosen color scheme
- Fully responsive mobile-first design
- Beautiful gradient accents and hover effects

### Component Library
- **Navigation**: Sticky header with mobile hamburger menu
- **Hero Section**: Eye-catching hero with CTA and statistics
- **Services Grid**: Showcases 4 main services with icons
- **Testimonials**: Client testimonials with star ratings
- **Contact Form**: Full validation with Resend email integration
- **Blog System**: Dynamic blog listing and individual post pages

### Animations
- Page transitions with Framer Motion
- Scroll-triggered reveal animations
- Hover effects on cards and buttons
- Staggered container animations
- Smooth loading states

### Forms & Validation
- React Hook Form for form management
- Zod for schema validation
- Server-side email sending with Resend
- Error handling and user feedback

### Sanity CMS Integration
- Full schema definitions for all content types
- Ready-to-use content structure
- Image optimization support
- Portable text content blocks

## Key Dependencies

- **Next.js 16**: React framework with App Router
- **React 19**: Latest React with canary features
- **Framer Motion**: Animation library
- **Tailwind CSS v4**: Utility-first CSS framework
- **Sanity**: Headless CMS
- **Resend**: Modern email service
- **React Hook Form**: Form state management
- **Zod**: TypeScript-first schema validation
- **Lucide React**: Icon library

## Customization

### Colors
Edit the design tokens in `app/globals.css`:
- Primary color: `--primary`
- Secondary color: `--secondary`
- Accent color: `--accent`
- Modify OKLCH color values to change the theme

### Content
Update the `servicesData`, `testimonials`, `blogPosts`, and team members arrays in their respective component files.

### Font Family
Currently using Geist and Geist Mono from Google Fonts. Change fonts in:
1. `app/layout.tsx` - Import different fonts
2. `app/globals.css` - Update the `--font-sans` and `--font-mono` variables

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production
Make sure these are set in your production environment:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `RESEND_API_KEY`

## Support

For questions or issues:
1. Check Sanity docs: https://www.sanity.io/docs
2. Check Resend docs: https://resend.com/docs
3. Check Next.js docs: https://nextjs.org/docs
4. Check Framer Motion docs: https://www.framer.com/motion

## License

This project is licensed under the MIT License.
