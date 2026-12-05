import type { CollectionConfig } from 'payload'

import { internalName } from '@/fields/shared/Name'

export const ModuleTeaser: CollectionConfig = {
  slug: 'moduleTeaser',
  admin: {
    useAsTitle: internalName.name,
  },
  labels: {
    singular: '🧩 Module > Teaser',
    plural: '🧩 Teasers',
  },
  fields: [
    internalName,
    {
      name: 'headline',
      label: 'Headline',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      label: 'Description',
      type: 'richText',
      required: true,
    },
    {
      name: 'media',
      label: 'Media',
      type: 'relationship',
      relationTo: 'media',
      required: true,
    },
  ],
}
