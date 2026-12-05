import type { CollectionConfig } from 'payload'

import { internalName } from '@/fields/shared/Name'

export const ModuleCTA: CollectionConfig = {
  slug: 'moduleCTA',
  admin: {
    useAsTitle: internalName.name,
  },
  labels: {
    singular: '🧩 Module > CTA',
    plural: '🧩 CTAs',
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
      name: 'cta',
      label: 'CTA',
      type: 'relationship',
      relationTo: ['linkInternal', 'linkExternal'],
      required: true,
    },
  ],
}
