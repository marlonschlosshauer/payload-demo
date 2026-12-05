import type { CollectionSlug, Field, GlobalConfig } from 'payload'

const linkFields = (): Field[] => {
  const linkCollections: CollectionSlug[] = ['linkInternal', 'linkExternal']

  return [
    {
      name: 'home',
      type: 'relationship',
      relationTo: linkCollections,
    },
    {
      name: 'items',
      type: 'relationship',
      relationTo: linkCollections,
      hasMany: true,
    },
  ]
}

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  fields: linkFields(),
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  fields: linkFields(),
}
