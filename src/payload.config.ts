import { vercelPostgresAdapter } from '@payloadcms/db-vercel-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { ModuleTeaser } from './collections/Module/ModuleTeaser'
import { Page } from '@/collections/Page'
import { ExternalLink, InternalLink } from '@/collections/Link'
import { ModuleCTA } from '@/collections/Module/ModuleCTA'
import { Footer, Navigation } from '@/globals/SiteLinks'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    dashboard: {
      defaultLayout: [
        { widgetSlug: 'recently-updated', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
      widgets: [
        {
          slug: 'recently-updated',
          label: 'Recently updated',
          Component: '/components/admin/RecentlyUpdated',
          minWidth: 'full',
        },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    // shared
    Users,
    Media,
    ExternalLink,
    InternalLink,
    // app
    Page,
    // modules
    ModuleTeaser,
    ModuleCTA,
  ],
  globals: [Navigation, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: vercelPostgresAdapter({
    push: false,
    pool: {
      connectionString: process.env.POSTGRES_URL || '',
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      alwaysInsertFields: true,
      clientUploads: true,
      collections: { [Media.slug]: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
