export function normalizeTags(value: unknown): string[] {
  if (!Array.isArray(value)) return []

  const tags = value
    .filter((tag): tag is string => typeof tag === 'string')
    .map((tag) => tag.trim())
    .filter(Boolean)
  return Array.from(new Set(tags))
}

export function filterByTag<T extends { tags: string[] }>(posts: T[], tag?: string) {
  return tag ? posts.filter((post) => post.tags.includes(tag)) : posts
}
