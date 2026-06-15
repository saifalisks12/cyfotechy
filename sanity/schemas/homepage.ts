import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      initialValue: 'Homepage',
      hidden: true,
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      of: [
        { type: 'hero' },
        { type: 'features' },
        { type: 'servicesSection' },
        { type: 'testimonialsSection' },
        { type: 'stats' },
        { type: 'cta' },
        { type: 'faqSection' },
        { type: 'logoCloud' },
        { type: 'timeline' },
        { type: 'richContent' },
        { type: 'researchSection' },
        { type: 'aiSection' },
        { type: 'blogSection' },
        { type: 'caseStudiesSection' },
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO Settings',
      type: 'seo',
      group: 'seo',
    }),
  ],
})
