import type { CollectionConfig } from 'payload'

import { internalName } from '@/fields/shared/Name'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: internalName.name,
  },
  auth: true,
  fields: [internalName],
}
