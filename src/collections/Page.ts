import type { CollectionConfig } from 'payload'

import { internalName } from '@/fields/shared/Name'

export const Page: CollectionConfig = {
  slug: 'page',
  admin: {
    useAsTitle: internalName.name,
  },
  labels: {
    singular: '📄 Page',
    plural: '📄 Pages',
  },
  fields: [
    internalName,
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'content',
      label: 'Content',
      type: 'blocks',
      blocks: [
        {
          slug: 'pageLanding',
          fields: [
            {
              name: 'modules',
              label: 'Modules',
              type: 'relationship',
              relationTo: ['moduleTeaser', 'moduleCTA'],
              hasMany: true,
            },
            {
              name: 'brand',
              type: 'select',
              options: [
                {
                  label: 'Standard',
                  value: 'default',
                },
                {
                  label: 'Wein',
                  value: 'wine',
                },
                {
                  label: 'Natur',
                  value: 'nature',
                },
                {
                  label: 'Stadt',
                  value: 'city',
                },
                {
                  label: 'Genuss',
                  value: 'enjoy',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'seoTitle',
      label: 'Title (SEO)',
      type: 'text',
      maxLength: 128,
    },
    {
      name: 'seoDescription',
      label: 'Description (SEO)',
      type: 'text',
      maxLength: 256,
    },
    {
      name: 'seoIndex',
      label: 'Index this page? (SEO)',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'seoFollow',
      label: 'Follow this page? (SEO)',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
