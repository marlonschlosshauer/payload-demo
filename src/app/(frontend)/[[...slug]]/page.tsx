import config from '@payload-config'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { normalizeSlug } from '@/lib/slug'

export default async function SlugPage({ params }: PageProps<'/[[...slug]]'>) {
  const { slug } = await params

  const normalizedSlug = normalizeSlug(slug)
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  const {
    docs: [page],
  } = await payload.find({
    collection: 'page',
    where: { slug: { equals: normalizedSlug } },
    limit: 1,
    pagination: false,
    overrideAccess: false,
    disableErrors: true,
    user,
  })

  if (!page) {
    notFound()
  }

  return <pre>{JSON.stringify(page, null, 2)}</pre>
}
