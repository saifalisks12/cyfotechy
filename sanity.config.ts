import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/plugins/content-structure'
import {schemaTypes} from './sanity/schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Cyfotechy',

  projectId: 'x8aizjnb',
  dataset: 'production',

  plugins: [structureTool()],

  schema: {
    types: schemaTypes,
  },
})
