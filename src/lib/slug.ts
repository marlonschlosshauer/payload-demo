export const normalizeSlug = (
  slug: (string | null | undefined) | (string | null | undefined)[],
) => {
  if (!slug) {
    return '/'
  }

  if (Array.isArray(slug)) {
    return `/${slug
      .filter((s) => !!s && s !== '/')
      .map((s) => s!.trim())
      .join('/')}`
  }

  return slug.startsWith('/') ? slug.trim() : `/${slug.trim()}`
}
