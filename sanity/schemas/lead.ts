import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'lead',
  title: 'Lead',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', title: 'Name', validation: (Rule) => Rule.required() }),
    defineField({ name: 'email', type: 'string', title: 'Email', validation: (Rule) => Rule.required() }),
    defineField({ name: 'company', type: 'string', title: 'Company' }),
    defineField({ name: 'industry', type: 'string', title: 'Industry' }),
    defineField({ name: 'service', type: 'string', title: 'Service Required' }),
    defineField({ name: 'budget', type: 'string', title: 'Budget' }),
    defineField({ name: 'timeline', type: 'string', title: 'Timeline' }),
    defineField({ name: 'requirements', type: 'text', title: 'Project Requirements', rows: 4 }),
    defineField({ name: 'notes', type: 'text', title: 'Additional Notes', rows: 3 }),
    defineField({ name: 'source', type: 'string', title: 'Source' }),
    defineField({ name: 'status', type: 'string', title: 'Status', options: { list: ['new', 'contacted', 'qualified', 'converted', 'closed'] } }),
    defineField({ name: 'createdAt', type: 'datetime', title: 'Created At' }),
  ],
})
