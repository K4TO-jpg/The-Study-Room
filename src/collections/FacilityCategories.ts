import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

export const FacilityCategories: CollectionConfig = {
  slug: 'facility-categories',
  labels: {
    singular: 'Facility category',
    plural: 'Facility categories',
  },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
    {
      name: 'facilities',
      type: 'join',
      collection: 'facilities',
      on: 'categories',
    },
  ],
}