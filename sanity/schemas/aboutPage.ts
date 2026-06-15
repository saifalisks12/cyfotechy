import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Page Title' }),
    defineField({ name: 'companyStory', type: 'text', title: 'Company Story', rows: 5 }),
    defineField({ name: 'mission', type: 'text', title: 'Mission', rows: 3 }),
    defineField({ name: 'vision', type: 'text', title: 'Vision', rows: 3 }),
    defineField({
      name: 'values', title: 'Core Values', type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'title', type: 'string', title: 'Title' },
        { name: 'description', type: 'text', title: 'Description', rows: 2 },
        { name: 'icon', type: 'string', title: 'Icon Name (Lucide)' },
      ]}],
    }),
    defineField({ name: 'image', type: 'image', title: 'Featured Image', options: { hotspot: true } }),
    defineField({
      name: 'stats', title: 'Statistics', type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'number', type: 'string', title: 'Number' },
        { name: 'label', type: 'string', title: 'Label' },
      ]}],
    }),
    defineField({ name: 'teamMembers', title: 'Team Members', type: 'array', of: [{ type: 'reference', to: [{ type: 'teamMember' }] }] }),
    defineField({ name: 'seo', title: 'SEO Settings', type: 'seo' }),
  ],
})
