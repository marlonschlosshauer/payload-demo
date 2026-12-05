import { createClient, fetchExchange } from '@urql/core'

import { POST } from '@/app/(payload)/api/graphql/route'

export function createPayloadGraphQLClient(headers: Headers) {
  const requestHeaders = new Headers()

  for (const name of ['authorization', 'cookie']) {
    const value = headers.get(name)
    if (value) requestHeaders.set(name, value)
  }

  return createClient({
    url: 'http://localhost/api/graphql',
    exchanges: [fetchExchange],
    preferGetMethod: false,
    fetchOptions: { headers: requestHeaders },
    // Run the GraphQL route in-process so server rendering can use the current session.
    fetch: (input, init) => POST(new Request(input, init)),
  })
}
