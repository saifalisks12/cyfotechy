export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteName,
  "logo": logo.asset->url,
  "favicon": favicon.asset->url,
  contactInfo,
  socialLinks,
  defaultSEO,
  footerContent,
  globalCTA,
  analyticsIds
}`

export const navigationQuery = `*[_type == "navigation"][0]{
  header[]{
    _key,
    label,
    link,
    children[]{
      _key,
      label,
      link
    }
  },
  footer[]{
    _key,
    label,
    link,
    children[]{
      _key,
      label,
      link
    }
  }
}`

export const homepageQuery = `*[_type == "homepage"][0]{
  ...,
  sections[]{
    ...,
    _type == "hero" => {
      ...,
      ctas[]->
    }
  },
  seo->
}`

export const servicesQuery = `*[_type == "service"] | order(orderRank) {
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  description,
  "icon": icon.asset->url,
  category,
  benefits,
  deliverables,
  process,
  technologies,
  faqs,
  seo
}`

export const serviceBySlugQuery = `*[_type == "service" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  description,
  "icon": icon.asset->url,
  category,
  benefits,
  deliverables,
  process,
  technologies,
  faqs,
  seo
}`

export const blogPostsQuery = `*[_type == "blogPost"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "image": image.asset->url,
  "author": author->{name, "image": image.asset->url, role},
  publishedAt,
  "categories": categories[]->{title, "slug": slug.current},
  "tags": tags[]->{title, "slug": slug.current},
  readTime
}`

export const blogPostBySlugQuery = `*[_type == "blogPost" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "image": image.asset->url,
  "author": author->{name, "image": image.asset->url, role, bio},
  publishedAt,
  "categories": categories[]->{title, "slug": slug.current},
  "tags": tags[]->{title, "slug": slug.current},
  readTime,
  content,
  seo
}`

export const blogCategoriesQuery = `*[_type == "blogCategory"] | order(title) {
  _id,
  title,
  "slug": slug.current,
  description
}`

export const blogTagsQuery = `*[_type == "blogTag"] | order(title) {
  _id,
  title,
  "slug": slug.current
}`

export const testimonialsQuery = `*[_type == "testimonial"] | order(orderRank) {
  _id,
  author,
  role,
  company,
  content,
  "image": image.asset->url,
  rating
}`

export const faqsQuery = `*[_type == "faq"] | order(orderRank) {
  _id,
  question,
  answer,
  category
}`

export const teamMembersQuery = `*[_type == "teamMember"] | order(orderRank) {
  _id,
  name,
  role,
  bio,
  "image": image.asset->url,
  email,
  social
}`

export const caseStudiesQuery = `*[_type == "caseStudy"] | order(orderRank) {
  _id,
  title,
  "slug": slug.current,
  client,
  industry,
  shortDescription,
  "image": image.asset->url,
  results
}`

export const caseStudyBySlugQuery = `*[_type == "caseStudy" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  client,
  industry,
  challenge,
  solution,
  technologyStack,
  results,
  metrics,
  testimonial,
  content,
  seo
}`

export const aboutPageQuery = `*[_type == "aboutPage"][0]{
  ...,
  seo
}`

export const contactInfoQuery = `*[_type == "contactInfo"][0]{
  ...
}`

export const chatbotConfigQuery = `*[_type == "chatbotConfig"][0]{
  ...
}`
