export interface SiteSettings {
  siteName: string
  logo?: string
  logoDark?: string
  favicon?: string
  tagline?: string
  contactInfo?: { email?: string; phone?: string; address?: string; city?: string; country?: string }
  socialLinks?: { linkedin?: string; twitter?: string; github?: string; youtube?: string; instagram?: string }
  defaultSEO?: SEO
  footerContent?: { description?: string; copyrightText?: string }
  globalCTA?: { title?: string; description?: string; buttonText?: string; buttonLink?: string }
}

export interface SEO {
  metaTitle?: string; metaDescription?: string; ogImage?: string
  ogTitle?: string; ogDescription?: string; twitterCard?: string
  noIndex?: boolean; canonicalUrl?: string; keywords?: string[]
}

export interface Service {
  _id: string; title: string; slug: string; shortDescription: string
  description?: any[]; icon?: string
  category: 'ai' | 'technology' | 'research' | 'strategy'
  benefits?: { title: string; description: string }[]
  deliverables?: string[]
  process?: { step: string; title: string; description: string }[]
  technologies?: string[]
  faqs?: { question: string; answer: string }[]
  seo?: SEO
}

export interface BlogPost {
  _id: string; title: string; slug: string
  excerpt?: string; image?: string
  author?: { name: string; image?: string; role?: string; bio?: string }
  publishedAt?: string
  categories?: { title: string; slug: string }[]
  tags?: { title: string; slug: string }[]
  readTime?: number; content?: any[]; featured?: boolean; seo?: SEO
}

export interface Testimonial {
  _id: string; author: string; role?: string; company?: string
  content: string; image?: string; rating?: number; featured?: boolean
}

export interface TeamMember {
  _id: string; name: string; role: string; bio?: string
  image?: string; email?: string
  social?: { twitter?: string; linkedin?: string; github?: string }
}

export interface FAQ { _id: string; question: string; answer: string; category?: string }

export interface CaseStudy {
  _id: string; title: string; slug: string; client?: string; industry?: string
  shortDescription?: string; image?: string; challenge?: string; solution?: string
  technologyStack?: string[]; results?: string
  metrics?: { label: string; value: string }[]
  testimonial?: string; seo?: SEO
}

export interface Lead {
  _id: string; name: string; email: string; company?: string
  industry?: string; service?: string; budget?: string; timeline?: string
  requirements?: string; notes?: string; source?: string
  status?: 'new' | 'contacted' | 'qualified' | 'converted' | 'closed'
}

export interface ChatbotConfig {
  enabled?: boolean; title?: string; subtitle?: string; greeting?: string
  questions?: { key: string; question: string; type: string; options?: string[]; required?: boolean; placeholder?: string }[]
  successMessage?: string; buttonText?: string; themeColor?: string
}
