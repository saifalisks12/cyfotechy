import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'details', title: 'Details' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title', group: 'content', validation: (Rule) => Rule.required() }),
    defineField({ name: 'slug', type: 'slug', title: 'Slug', group: 'content', options: { source: 'title' }, validation: (Rule) => Rule.required() }),
    defineField({ name: 'shortDescription', type: 'string', title: 'Short Description', group: 'content', validation: (Rule) => Rule.required() }),
    defineField({ name: 'description', type: 'array', title: 'Description', group: 'content', of: [{ type: 'block' }] }),
    defineField({ name: 'icon', type: 'image', title: 'Icon', group: 'content', options: { hotspot: true } }),
    defineField({ name: 'category', type: 'string', title: 'Category', group: 'content', options: { list: ['ai', 'technology', 'research', 'strategy'] } }),
    defineField({ name: 'orderRank', type: 'number', title: 'Order', group: 'content' }),
    defineField({
      name: 'benefits', title: 'Benefits', type: 'array', group: 'details',
      of: [{ type: 'object', fields: [
        { name: 'title', type: 'string', title: 'Title' },
        { name: 'description', type: 'text', title: 'Description', rows: 2 },
      ]}],
    }),
    defineField({
      name: 'deliverables', title: 'Deliverables', type: 'array', group: 'details',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'process', title: 'Process', type: 'array', group: 'details',
      of: [{ type: 'object', fields: [
        { name: 'step', type: 'string', title: 'Step Number' },
        { name: 'title', type: 'string', title: 'Title' },
        { name: 'description', type: 'text', title: 'Description', rows: 2 },
      ]}],
    }),
    defineField({
      name: 'technologies', title: 'Technologies', type: 'array', group: 'details',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'faqs', title: 'FAQs', type: 'array', group: 'details',
      of: [{ type: 'object', fields: [
        { name: 'question', type: 'string', title: 'Question' },
        { name: 'answer', type: 'text', title: 'Answer', rows: 3 },
      ]}],
    }),
    defineField({ name: 'seo', title: 'SEO Settings', type: 'seo', group: 'seo' }),
  ],
})
