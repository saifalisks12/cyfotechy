import siteSettings from './siteSettings'
import navigation from './navigation'
import homepage from './homepage'
import aboutPage from './aboutPage'
import service from './service'
import blogPost from './blogPost'
import blogCategory from './blogCategory'
import blogTag from './blogTag'
import testimonial from './testimonial'
import faq from './faq'
import teamMember from './teamMember'
import caseStudy from './caseStudy'
import contactInfo from './contactInfo'
import lead from './lead'
import chatbotConfig from './chatbotConfig'
import seo from './seo'
import {heroSection, featuresSection, servicesSection, testimonialsSection, statsSection, ctaSection, faqSection, logoCloudSection, timelineSection, richContentSection, researchSection, aiSection, blogSection, caseStudiesSection} from './sections'

export const schemaTypes = [
  // Singletons
  siteSettings,
  navigation,
  homepage,
  aboutPage,
  contactInfo,
  chatbotConfig,
  seo,

  // Documents
  service,
  blogPost,
  blogCategory,
  blogTag,
  testimonial,
  faq,
  teamMember,
  caseStudy,
  lead,

  // Section types (for homepage builder)
  heroSection,
  featuresSection,
  servicesSection,
  testimonialsSection,
  statsSection,
  ctaSection,
  faqSection,
  logoCloudSection,
  timelineSection,
  richContentSection,
  researchSection,
  aiSection,
  blogSection,
  caseStudiesSection,
]
