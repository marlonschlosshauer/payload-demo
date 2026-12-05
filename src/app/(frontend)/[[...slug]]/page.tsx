import { headers } from 'next/headers'
import { notFound } from 'next/navigation'

import { PageBySlug } from '@/lib/pageQuery'
import { createPayloadGraphQLClient } from '@/lib/payloadGraphQL'
import { normalizeSlug } from '@/lib/slug'

export default async function SlugPage({ params }: PageProps<'/[[...slug]]'>) {
  const { slug } = await params

  const normalizedSlug = normalizeSlug(slug)
  const client = createPayloadGraphQLClient(await headers())
  const { data, error } = await client.query(PageBySlug, { slug: normalizedSlug }).toPromise()

  if (error) {
    const status = error.graphQLErrors[0]?.extensions.statusCode
    if (status === 401 || status === 403) notFound()

    throw error
  }

  const page = data?.Pages?.docs[0]
  if (!page) {
    notFound()
  }

  return <pre>{JSON.stringify(page, null, 2)}</pre>
}
