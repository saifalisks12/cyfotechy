export const siteConfig = {
  name: 'Cyfotechy',
  tagline: 'AI-Powered Consulting, Research & Strategy',
  description: 'Transform your business with AI consulting, equity research, technology development, and strategic advisory services.',
  url: 'https://cyfotechy.com',
  contact: {
    email: 'hello@cyfotechy.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
  },
  social: {
    linkedin: '#',
    twitter: '#',
    github: '#',
  },
  navigation: [
    { href: '/', label: 'Home' },
    {
      label: 'Services',
      children: [
        { href: '/services/ai', label: 'AI Services' },
        { href: '/services/technology', label: 'Technology' },
        { href: '/services/research', label: 'Research' },
        { href: '/services/strategy', label: 'Strategy' },
      ],
    },
    { href: '/about', label: 'About' },
    { href: '/insights', label: 'Insights' },
    { href: '/contact', label: 'Contact' },
  ],
  footerSections: [
    {
      title: 'Services',
      links: [
        { label: 'AI Consulting', href: '/services/ai' },
        { label: 'Technology', href: '/services/technology' },
        { label: 'Research', href: '/services/research' },
        { label: 'Strategy', href: '/services/strategy' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Insights', href: '/insights' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ],
  stats: [
    { number: '150+', label: 'Projects Delivered' },
    { number: '50+', label: 'AI Solutions' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '12+', label: 'Years Experience' },
  ],
} as const
