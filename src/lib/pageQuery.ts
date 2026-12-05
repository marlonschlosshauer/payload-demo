import { graphql } from 'gql.tada'

export const PageBySlug = graphql(`
  query PageBySlug($slug: String!) {
    Pages(where: { slug: { equals: $slug } }, limit: 1, pagination: false) {
      docs {
        id
        internalName
        slug
        seoTitle
        seoDescription
        seoIndex
        seoFollow
        createdAt
        updatedAt
        content {
          __typename
          ... on PageLanding {
            id
            blockName
            blockType
            brand
            modules {
              relationTo
              value {
                __typename
                ... on ModuleTeaser {
                  id
                  internalName
                  headline
                  description
                  media {
                    id
                    url
                    alt
                    width
                    height
                  }
                }
                ... on ModuleCTA {
                  id
                  internalName
                  headline
                  description
                  cta {
                    relationTo
                    value {
                      __typename
                      ... on LinkInternal {
                        id
                        label
                        inNewTab
                        page {
                          id
                          slug
                        }
                      }
                      ... on LinkExternal {
                        id
                        label
                        href
                        inNewTab
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`)
