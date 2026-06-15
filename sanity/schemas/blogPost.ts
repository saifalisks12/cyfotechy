import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title', group: 'content', validation: (Rule) => Rule.required() }),
    defineField({ name: 'slug', type: 'slug', title: 'Slug', group: 'content', options: { source: 'title' }, validation: (Rule) => Rule.required() }),
    defineField({ name: 'excerpt', type: 'text', title: 'Excerpt', group: 'content', rows: 3 }),
    defineField({ name: 'image', type: 'image', title: 'Featured Image', group: 'content', options: { hotspot: true } }),
    defineField({ name: 'author', type: 'reference', title: 'Author', group: 'content', to: [{ type: 'teamMember' }] }),
    defineField({ name: 'publishedAt', type: 'datetime', title: 'Published At', group: 'content' }),
    defineField({ name: 'readTime', type: 'number', title: 'Read Time (minutes)', group: 'content' }),
    defineField({ name: 'categories', type: 'array', title: 'Categories', group: 'content', of: [{ type: 'reference', to: [{ type: 'blogCategory' }] }] }),
    defineField({ name: 'tags', type: 'array', title: 'Tags', group: 'content', of: [{ type: 'reference', to: [{ type: 'blogTag' }] }] }),
    defineField({ name: 'featured', type: 'boolean', title: 'Featured Post', group: 'content' }),
    defineField({ name: 'content', type: 'array', title: 'Content', group: 'content', of: [{ type: 'block' }, { type: 'image' }, { type: 'code' }] }),
    defineField({ name: 'seo', title: 'SEO Settings', type: 'seo', group: 'seo' }),
  ],
  orderings: [
    { title: 'Published Date', name: 'publishedAt', by: [{ field: 'publishedAt', direction: 'desc' }] },
  ],
})
