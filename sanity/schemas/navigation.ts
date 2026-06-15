import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  fields: [
    defineField({
      name: 'header',
      title: 'Header Navigation',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'headerItem',
          title: 'Navigation Item',
          fields: [
            { name: 'label', type: 'string', title: 'Label', validation: (Rule) => Rule.required() },
            { name: 'link', type: 'string', title: 'Link' },
            {
              name: 'children',
              type: 'array',
              title: 'Dropdown Items',
              of: [
                {
                  type: 'object',
                  fields: [
                    { name: 'label', type: 'string', title: 'Label' },
                    { name: 'link', type: 'string', title: 'Link' },
                    { name: 'description', type: 'string', title: 'Description' },
                  ],
                },
              ],
            },
            {
              name: 'isButton',
              title: 'Show as Button',
              type: 'boolean',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'footer',
      title: 'Footer Navigation',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'footerSection',
          title: 'Footer Section',
          fields: [
            { name: 'label', type: 'string', title: 'Section Label' },
            {
              name: 'children',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    { name: 'label', type: 'string', title: 'Label' },
                    { name: 'link', type: 'string', title: 'Link' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  ],
})
