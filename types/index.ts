export interface SEO {
  metaTitle?: string; metaDescription?: string; ogImage?: string
  ogTitle?: string; ogDescription?: string; twitterCard?: string
  noIndex?: boolean; canonicalUrl?: string; keywords?: string[]
}

export interface Service {
  id: string; title: string; slug: string; shortDescription: string
  description?: string; icon?: string
  category: 'ai' | 'technology' | 'research' | 'strategy'
  features?: { title: string; description: string }[]
  deliverables?: string[]
  process?: { step: number; title: string; description: string }[]
  technologies?: string[]
  faqs?: { question: string; answer: string }[]
}

export interface BlogPost {
  id: string; title: string; slug: string
  excerpt?: string; image?: string
  author?: { name: string; role?: string; bio?: string }
  publishedAt?: string
  categories?: string[]
  tags?: string[]
  readTime?: string; content?: string; featured?: boolean
}

export interface Testimonial {
  id: string; author: string; role?: string; company?: string
  content: string; rating?: number; featured?: boolean
}

export interface TeamMember {
  id: string; name: string; role: string; bio?: string
  initials: string
}

export interface FAQ { id: string; question: string; answer: string; category?: string }

export interface CaseStudy {
  id: string; title: string; slug: string; client?: string; industry?: string
  shortDescription?: string; challenge?: string; solution?: string
  technologyStack?: string[]; results?: string
  metrics?: { label: string; value: string }[]
}

export interface Stat {
  number: string; label: string
}
