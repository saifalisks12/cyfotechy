import { defineField, defineType } from "sanity"

export default defineType({
  name: "blogTag",
  title: "Blog Tag",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", title: "Title", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", title: "Slug", options: { source: "title" } }),
  ],
})
