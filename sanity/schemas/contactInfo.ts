import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'contactInfo',
  title: 'Contact Information',
  type: 'document',
  fields: [
    defineField({ name: 'email', type: 'string', title: 'Email' }),
    defineField({ name: 'phone', type: 'string', title: 'Phone' }),
    defineField({ name: 'address', type: 'text', title: 'Address', rows: 2 }),
    defineField({ name: 'city', type: 'string', title: 'City' }),
    defineField({ name: 'country', type: 'string', title: 'Country' }),
    defineField({ name: 'mapUrl', type: 'url', title: 'Google Maps URL' }),
    defineField({ name: 'businessHours', type: 'text', title: 'Business Hours', rows: 3 }),
    defineField({ name: 'formEmail', type: 'string', title: 'Form Submission Email' }),
    defineField({ name: 'responseTime', type: 'string', title: 'Response Time' }),
  ],
})
