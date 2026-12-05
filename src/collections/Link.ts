import type { CollectionConfig } from 'payload'

import { internalName } from '@/fields/shared/Name'

export const InternalLink: CollectionConfig = {
  slug: 'linkInternal',
  admin: {
    useAsTitle: internalName.name,
  },
  labels: {
    singular: '🔗 Link > Internal',
    plural: '🔗 Links (Internal)',
  },
  fields: [
    internalName,
    {
      name: 'label',
      label: 'Label',
      type: 'text',
      required: true,
    },
    {
      name: 'page',
      label: 'Page',
      type: 'relationship',
      relationTo: 'page',
      required: true,
    },
    {
      name: 'inNewTab',
      label: 'Open in new tab?',
      type: 'checkbox',
    },
  ],
}

export const ExternalLink: CollectionConfig = {
  slug: 'linkExternal',
  admin: {
    useAsTitle: internalName.name,
  },
  labels: {
    singular: '🔗 Link > External',
    plural: '🔗 Links (External)',
  },
  fields: [
    internalName,
    {
      name: 'label',
      label: 'Label',
      type: 'text',
      required: true,
    },
    {
      name: 'href',
      label: 'URL',
      type: 'text',
      required: true,
      validate: (value: unknown) => {
        if (
          typeof value !== 'string' ||
          !/^https?:\/\/[^/\\\s]/i.test(value) ||
          !URL.canParse(value)
        ) {
          return 'Enter a valid absolute URL starting with http:// or https://.'
        }

        return true
      },
    },
    {
      name: 'inNewTab',
      label: 'Open in new tab?',
      type: 'checkbox',
    },
  ],
}
