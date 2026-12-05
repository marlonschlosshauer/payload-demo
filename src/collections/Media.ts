import type { CollectionConfig } from 'payload'

import { internalName } from '@/fields/shared/Name'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: internalName.name,
  },
  labels: {
    singular: '🖼️ Media',
    plural: '🖼️ Media',
  },
  access: {
    read: () => true,
  },
  fields: [
    internalName,
    {
      name: 'alt',
      label: 'Alt',
      type: 'text',
      required: true,
    },
    {
      name: 'copyright',
      label: 'Copyright',
      type: 'text',
    },
    {
      name: 'expiration',
      label: 'Expiration?',
      type: 'date',
    },
  ],
  upload: true,
}
