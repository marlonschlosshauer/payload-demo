import Link from 'next/link'
import type { CollectionSlug, GlobalSlug, WidgetServerProps } from 'payload'
import { formatAdminURL } from 'payload/shared'

const limit = 10

const collections = [
  { slug: 'page', type: 'Page', fallback: 'slug' },
  { slug: 'moduleTeaser', type: 'Teaser', fallback: 'headline' },
  { slug: 'moduleCTA', type: 'CTA', fallback: 'headline' },
  { slug: 'linkExternal', type: 'External link', fallback: 'label' },
  { slug: 'linkInternal', type: 'Internal link', fallback: 'label' },
  { slug: 'media', type: 'Media', fallback: 'filename' },
] as const satisfies readonly { slug: CollectionSlug; type: string; fallback: string }[]

const globals = [
  { slug: 'navigation', title: 'Navigation' },
  { slug: 'footer', title: 'Footer' },
] as const satisfies readonly { slug: GlobalSlug; title: string }[]

type RecentEntry = {
  title: string
  type: string
  updatedAt: string
  href: string
}

async function loadRecentEntries({ req, permissions }: WidgetServerProps): Promise<RecentEntry[]> {
  const { payload } = req
  const readOptions = { depth: 0, disableErrors: true, overrideAccess: false } as const
  const adminRoute = payload.config.routes.admin

  const entries = await Promise.all([
    ...collections
      .filter(({ slug }) => permissions.collections?.[slug]?.read)
      .map(async ({ slug, type, fallback }) => {
        const { docs } = await payload.find({
          ...readOptions,
          req: { ...req, query: { ...req.query } },
          collection: slug,
          limit,
          pagination: false,
          select: { internalName: true, updatedAt: true, [fallback]: true },
          sort: ['-updatedAt', '-id'],
        })

        return docs.map(({ id, internalName, updatedAt, ...fields }) => {
          const fallbackTitle = (fields as Partial<Record<typeof fallback, string | null>>)[
            fallback
          ]

          return {
            title: internalName?.trim() || fallbackTitle?.trim() || `Untitled (${id})`,
            type,
            updatedAt,
            href: formatAdminURL({ adminRoute, path: `/collections/${slug}/${id}` }),
          }
        })
      }),
    ...globals
      .filter(({ slug }) => permissions.globals?.[slug]?.read)
      .map(async ({ slug, title }) => {
        const global = await payload.findGlobal({
          ...readOptions,
          req: { ...req, query: { ...req.query } },
          slug,
          select: { updatedAt: true },
        })

        return global?.updatedAt
          ? [
              {
                title,
                type: 'Global',
                updatedAt: global.updatedAt,
                href: formatAdminURL({ adminRoute, path: `/globals/${slug}` }),
              },
            ]
          : []
      }),
  ])

  return entries
    .flat()
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .slice(0, limit)
}

export default async function RecentlyUpdated(props: WidgetServerProps) {
  const entries = await loadRecentEntries(props).catch((err: unknown) => {
    props.req.payload.logger.error({ err, msg: 'Failed to load recently updated entries' })
    return null
  })
  const dateFormatter = new Intl.DateTimeFormat(props.req.i18n.language, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  })

  return (
    <section className="recently-updated">
      <h2>Recently updated</h2>
      {entries === null ? (
        <p>Recent updates could not be loaded.</p>
      ) : entries.length === 0 ? (
        <p>No recent content updates yet.</p>
      ) : (
        <table aria-label="Recently updated content">
          <thead>
            <tr>
              <th scope="col">Entry</th>
              <th scope="col">Type</th>
              <th scope="col">Updated (UTC)</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(({ href, title, type, updatedAt }) => (
              <tr key={href}>
                <td>
                  <Link href={href}>{title}</Link>
                </td>
                <td>{type}</td>
                <td>
                  <time dateTime={updatedAt}>{dateFormatter.format(new Date(updatedAt))}</time>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
