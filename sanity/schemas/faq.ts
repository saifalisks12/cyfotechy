import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    defineField({ name: 'question', type: 'string', title: 'Question', validation: (Rule) => Rule.required() }),
    defineField({ name: 'answer', type: 'text', title: 'Answer', rows: 4, validation: (Rule) => Rule.required() }),
    defineField({ name: 'category', type: 'string', title: 'Category' }),
    defineField({ name: 'orderRank', type: 'number', title: 'Order' }),
  ],
})
