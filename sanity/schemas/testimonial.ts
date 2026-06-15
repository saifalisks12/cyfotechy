import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'author', type: 'string', title: 'Author', validation: (Rule) => Rule.required() }),
    defineField({ name: 'role', type: 'string', title: 'Role' }),
    defineField({ name: 'company', type: 'string', title: 'Company' }),
    defineField({ name: 'content', type: 'text', title: 'Content', validation: (Rule) => Rule.required() }),
    defineField({ name: 'image', type: 'image', title: 'Image', options: { hotspot: true } }),
    defineField({ name: 'rating', type: 'number', title: 'Rating', options: { list: [1, 2, 3, 4, 5] } }),
    defineField({ name: 'featured', type: 'boolean', title: 'Featured' }),
    defineField({ name: 'orderRank', type: 'number', title: 'Order' }),
  ],
})
