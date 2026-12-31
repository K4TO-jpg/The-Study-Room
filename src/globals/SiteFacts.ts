import type { GlobalConfig } from 'payload'
import { anyone, editorsOnly } from '../access'

// Shared site facts managed centrally in Payload.
export const SiteFacts: GlobalConfig = {
  slug: 'site-facts',
  label: 'Site facts',
  admin: {
    description: 'Change these here, once: every page reads them from here.',
  },
  access: {
    read: anyone,
    update: editorsOnly,
  },
  fields: [
    {
      name: 'pricingRule',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Shown on the home page and on every workshop page.',
      },
    },
    {
      name: 'place',
      type: 'text',
      required: true,
      admin: {
        description: 'Address or location shown on the website.',
      },
    },
    {
      name: 'mapLatitude',
      type: 'number',
      min: -85,
      max: 85,
      admin: {
        description: 'Latitude of the study hall for OpenStreetMap.',
      },
    },
    {
      name: 'mapLongitude',
      type: 'number',
      min: -180,
      max: 180,
      admin: {
        description: 'Longitude of the study hall for OpenStreetMap.',
      },
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      admin: {
        description: 'Shown on the Contact page.',
      },
    },
  ],
}