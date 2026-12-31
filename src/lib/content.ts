import type { Post, Project } from '@/types/content'

const postModules = import.meta.glob<Post>('../content/blog/*.md', {
  eager: true,
  import: 'default',
  query: '?vibefab-content',
})
const projectModules = import.meta.glob<Project>('../content/projects/*.md', {
  eager: true,
  import: 'default',
  query: '?vibefab-content',
})

export const posts = Object.values(postModules).sort(
  (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
)
export const projects = Object.values(projectModules).sort(
  (a, b) => Number(b.featured) - Number(a.featured) || a.slug.localeCompare(b.slug),
)

function sortedLabels(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, 'ko'))
}

export const categories = sortedLabels(posts.map((post) => post.category))
export const tags = sortedLabels(posts.flatMap((post) => post.tags))

export function filterPosts(query: string, category: string, tag: string) {
  const search = query.trim().toLowerCase()
  return posts.filter((post) =>
    (!category || post.category === category) &&
    (!tag || post.tags.includes(tag)) &&
    [post.title, post.description, post.category, ...post.tags]
      .some((value) => value.toLowerCase().includes(search)),
  )
}

const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})

export function formatDate(date: string) {
  return dateFormatter.format(new Date(date))
}
