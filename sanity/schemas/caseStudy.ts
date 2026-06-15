import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required() }),
    defineField({ name: 'slug', type: 'slug', title: 'Slug', options: { source: 'title' }, validation: (Rule) => Rule.required() }),
    defineField({ name: 'client', type: 'string', title: 'Client' }),
    defineField({ name: 'industry', type: 'string', title: 'Industry' }),
    defineField({ name: 'shortDescription', type: 'text', title: 'Short Description', rows: 2 }),
    defineField({ name: 'image', type: 'image', title: 'Image', options: { hotspot: true } }),
    defineField({ name: 'challenge', type: 'text', title: 'Challenge', rows: 4 }),
    defineField({ name: 'solution', type: 'text', title: 'Solution', rows: 4 }),
    defineField({ name: 'technologyStack', type: 'array', title: 'Technology Stack', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'results', type: 'text', title: 'Results', rows: 4 }),
    defineField({
      name: 'metrics', title: 'Key Metrics', type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'label', type: 'string', title: 'Label' },
        { name: 'value', type: 'string', title: 'Value' },
      ]}],
    }),
    defineField({ name: 'testimonial', type: 'text', title: 'Client Testimonial', rows: 3 }),
    defineField({ name: 'content', type: 'array', title: 'Content', of: [{ type: 'block' }, { type: 'image' }] }),
    defineField({ name: 'seo', title: 'SEO Settings', type: 'seo' }),
    defineField({ name: 'orderRank', type: 'number', title: 'Order' }),
  ],
})
