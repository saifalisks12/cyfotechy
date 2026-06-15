import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'general', title: 'General' },
    { name: 'seo', title: 'SEO' },
    { name: 'social', title: 'Social' },
    { name: 'footer', title: 'Footer' },
    { name: 'analytics', title: 'Analytics' },
  ],
  fields: [
    defineField({
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      group: 'general',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'general',
      options: { hotspot: true },
    }),
    defineField({
      name: 'logoDark',
      title: 'Logo (Dark Mode)',
      type: 'image',
      group: 'general',
      options: { hotspot: true },
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      group: 'general',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      group: 'general',
    }),
    defineField({
      name: 'contactInfo',
      title: 'Contact Information',
      type: 'object',
      group: 'general',
      fields: [
        { name: 'email', type: 'string', title: 'Email' },
        { name: 'phone', type: 'string', title: 'Phone' },
        { name: 'address', type: 'text', title: 'Address', rows: 2 },
        { name: 'city', type: 'string', title: 'City' },
        { name: 'country', type: 'string', title: 'Country' },
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'object',
      group: 'social',
      fields: [
        { name: 'linkedin', type: 'url', title: 'LinkedIn' },
        { name: 'twitter', type: 'url', title: 'Twitter / X' },
        { name: 'github', type: 'url', title: 'GitHub' },
        { name: 'youtube', type: 'url', title: 'YouTube' },
        { name: 'instagram', type: 'url', title: 'Instagram' },
      ],
    }),
    defineField({
      name: 'defaultSEO',
      title: 'Default SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'footerContent',
      title: 'Footer Content',
      type: 'object',
      group: 'footer',
      fields: [
        { name: 'description', type: 'text', title: 'Description', rows: 3 },
        { name: 'copyrightText', type: 'string', title: 'Copyright Text' },
      ],
    }),
    defineField({
      name: 'globalCTA',
      title: 'Global CTA',
      type: 'object',
      group: 'footer',
      fields: [
        { name: 'title', type: 'string', title: 'Title' },
        { name: 'description', type: 'text', title: 'Description', rows: 2 },
        { name: 'buttonText', type: 'string', title: 'Button Text' },
        { name: 'buttonLink', type: 'string', title: 'Button Link' },
      ],
    }),
    defineField({
      name: 'analyticsIds',
      title: 'Analytics IDs',
      type: 'object',
      group: 'analytics',
      fields: [
        { name: 'googleAnalytics', type: 'string', title: 'Google Analytics ID' },
        { name: 'facebookPixel', type: 'string', title: 'Facebook Pixel ID' },
      ],
    }),
  ],
})
