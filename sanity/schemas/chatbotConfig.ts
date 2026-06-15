import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'chatbotConfig',
  title: 'Chatbot Configuration',
  type: 'document',
  fields: [
    defineField({ name: 'enabled', type: 'boolean', title: 'Enable Chatbot' }),
    defineField({ name: 'title', type: 'string', title: 'Chatbot Title' }),
    defineField({ name: 'subtitle', type: 'string', title: 'Subtitle' }),
    defineField({ name: 'greeting', type: 'string', title: 'Greeting Message' }),
    defineField({
      name: 'questions', title: 'Conversation Questions', type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'key', type: 'string', title: 'Field Key' },
        { name: 'question', type: 'string', title: 'Question' },
        { name: 'type', type: 'string', title: 'Input Type', options: { list: ['text', 'email', 'tel', 'select', 'textarea'] } },
        { name: 'options', type: 'array', title: 'Options (for select)', of: [{ type: 'string' }] },
        { name: 'required', type: 'boolean', title: 'Required' },
        { name: 'placeholder', type: 'string', title: 'Placeholder' },
      ]}],
    }),
    defineField({ name: 'successMessage', type: 'text', title: 'Success Message', rows: 2 }),
    defineField({ name: 'buttonText', type: 'string', title: 'Submit Button Text' }),
    defineField({ name: 'themeColor', type: 'string', title: 'Theme Color' }),
  ],
})
