import { defineField, defineType } from 'sanity'

export const heroSection = defineType({
  name: 'hero',
  title: 'Hero Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required() }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 3 }),
    defineField({ name: 'background', type: 'image', title: 'Background Image', options: { hotspot: true } }),
    defineField({
      name: 'ctas', type: 'array', title: 'CTA Buttons',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string', title: 'Label' },
          { name: 'link', type: 'string', title: 'Link' },
          { name: 'variant', type: 'string', title: 'Variant', options: { list: ['primary', 'secondary', 'outline'] } },
        ],
      }],
    }),
    defineField({
      name: 'stats', type: 'array', title: 'Statistics',
      of: [{
        type: 'object',
        fields: [
          { name: 'number', type: 'string', title: 'Number' },
          { name: 'label', type: 'string', title: 'Label' },
          { name: 'suffix', type: 'string', title: 'Suffix' },
        ],
      }],
    }),
    defineField({ name: 'showGradient', type: 'boolean', title: 'Show Gradient Overlay' }),
  ],
})

export const featuresSection = defineType({
  name: 'features',
  title: 'Features Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({
      name: 'features', type: 'array', title: 'Features',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', type: 'string', title: 'Title' },
          { name: 'description', type: 'text', title: 'Description', rows: 2 },
          { name: 'icon', type: 'string', title: 'Icon Name (Lucide)' },
          { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } },
        ],
      }],
    }),
    defineField({ name: 'columns', type: 'number', title: 'Columns', options: { list: [1, 2, 3, 4] } }),
  ],
})

export const servicesSection = defineType({
  name: 'servicesSection',
  title: 'Services Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({ name: 'services', type: 'array', title: 'Services', of: [{ type: 'reference', to: [{ type: 'service' }] }] }),
    defineField({ name: 'showAllLink', type: 'boolean', title: 'Show "View All" Link' }),
  ],
})

export const testimonialsSection = defineType({
  name: 'testimonialsSection',
  title: 'Testimonials Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({ name: 'testimonials', type: 'array', title: 'Testimonials', of: [{ type: 'reference', to: [{ type: 'testimonial' }] }] }),
    defineField({ name: 'style', type: 'string', title: 'Style', options: { list: ['grid', 'carousel', 'masonry'] } }),
  ],
})

export const statsSection = defineType({
  name: 'stats',
  title: 'Statistics Section',
  type: 'object',
  fields: [
    defineField({
      name: 'stats', type: 'array', title: 'Statistics',
      of: [{
        type: 'object',
        fields: [
          { name: 'number', type: 'string', title: 'Number' },
          { name: 'label', type: 'string', title: 'Label' },
          { name: 'prefix', type: 'string', title: 'Prefix' },
          { name: 'suffix', type: 'string', title: 'Suffix' },
        ],
      }],
    }),
    defineField({ name: 'background', type: 'string', title: 'Background Style', options: { list: ['light', 'dark', 'gradient'] } }),
  ],
})

export const ctaSection = defineType({
  name: 'cta',
  title: 'CTA Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required() }),
    defineField({ name: 'description', type: 'text', title: 'Description', rows: 2 }),
    defineField({ name: 'buttonText', type: 'string', title: 'Button Text' }),
    defineField({ name: 'buttonLink', type: 'string', title: 'Button Link' }),
    defineField({ name: 'variant', type: 'string', title: 'Variant', options: { list: ['default', 'primary', 'dark'] } }),
    defineField({ name: 'backgroundImage', type: 'image', title: 'Background Image', options: { hotspot: true } }),
  ],
})

export const faqSection = defineType({
  name: 'faqSection',
  title: 'FAQ Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({ name: 'faqs', type: 'array', title: 'FAQs', of: [{ type: 'reference', to: [{ type: 'faq' }] }] }),
    defineField({ name: 'categories', type: 'array', title: 'Filter by Categories', of: [{ type: 'string' }] }),
  ],
})

export const logoCloudSection = defineType({
  name: 'logoCloud',
  title: 'Logo Cloud Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({
      name: 'logos', type: 'array', title: 'Logos',
      of: [{
        type: 'object',
        fields: [
          { name: 'name', type: 'string', title: 'Company Name' },
          { name: 'logo', type: 'image', title: 'Logo', options: { hotspot: true } },
          { name: 'url', type: 'url', title: 'Website URL' },
        ],
      }],
    }),
  ],
})

export const timelineSection = defineType({
  name: 'timeline',
  title: 'Timeline Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({
      name: 'steps', type: 'array', title: 'Timeline Steps',
      of: [{
        type: 'object',
        fields: [
          { name: 'year', type: 'string', title: 'Year/Label' },
          { name: 'title', type: 'string', title: 'Title' },
          { name: 'description', type: 'text', title: 'Description', rows: 3 },
          { name: 'icon', type: 'string', title: 'Icon Name (Lucide)' },
        ],
      }],
    }),
  ],
})

export const richContentSection = defineType({
  name: 'richContent',
  title: 'Rich Content Section',
  type: 'object',
  fields: [
    defineField({ name: 'content', type: 'array', title: 'Content', of: [{ type: 'block' }, { type: 'image' }] }),
  ],
})

export const researchSection = defineType({
  name: 'researchSection',
  title: 'Research Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({
      name: 'researchAreas', type: 'array', title: 'Research Areas',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', type: 'string', title: 'Title' },
          { name: 'description', type: 'text', title: 'Description', rows: 2 },
          { name: 'icon', type: 'string', title: 'Icon Name (Lucide)' },
          { name: 'link', type: 'string', title: 'Link' },
        ],
      }],
    }),
  ],
})

export const aiSection = defineType({
  name: 'aiSection',
  title: 'AI Capabilities Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({
      name: 'capabilities', type: 'array', title: 'Capabilities',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', type: 'string', title: 'Title' },
          { name: 'description', type: 'text', title: 'Description', rows: 2 },
          { name: 'icon', type: 'string', title: 'Icon Name (Lucide)' },
        ],
      }],
    }),
  ],
})

export const blogSection = defineType({
  name: 'blogSection',
  title: 'Blog/Insights Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({ name: 'count', type: 'number', title: 'Number of Posts to Show' }),
    defineField({ name: 'showAllLink', type: 'boolean', title: 'Show "View All" Link' }),
  ],
})

export const caseStudiesSection = defineType({
  name: 'caseStudiesSection',
  title: 'Case Studies Section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title' }),
    defineField({ name: 'subtitle', type: 'text', title: 'Subtitle', rows: 2 }),
    defineField({ name: 'caseStudies', type: 'array', title: 'Case Studies', of: [{ type: 'reference', to: [{ type: 'caseStudy' }] }] }),
  ],
})
