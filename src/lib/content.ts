import { blogCategories } from '@/config/blog-categories'
import { lectureCategories } from '@/config/lectures'
import type { Post, Project } from '@/types/content'

const postModules = import.meta.glob<Post>('../content/blog/*.md', {
  eager: true,
  import: 'default',
  query: '?vibefab-content',
})
const lectureModules = import.meta.glob<Post>(['../content/lectures/*.md', '!../content/lectures/README.md'], {
  eager: true,
  import: 'default',
  query: '?vibefab-content',
})
const projectModules = import.meta.glob<Project>('../content/projects/*.md', {
  eager: true,
  import: 'default',
  query: '?vibefab-content',
})

function newestFirst(a: Post, b: Post) {
  return b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
}

export const posts = Object.values(postModules).sort(newestFirst)
const lectures = Object.values(lectureModules).sort(newestFirst)
export const projects = Object.values(projectModules).sort(
  (a, b) => Number(b.featured) - Number(a.featured) || a.slug.localeCompare(b.slug),
)

function sortedLabels(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, 'ko'))
}

export const articleSections = {
  blog: {
    title: 'Blog',
    description: 'AI와 소프트웨어 개발에 관한 기록입니다.',
    label: '게시글',
    entries: posts,
    categories: blogCategories.map(({ name }) => name),
    tags: sortedLabels(posts.flatMap((post) => post.tags)),
  },
  lectures: {
    title: 'Lectures',
    description: 'Statistics와 Agentic AI 강의 자료를 모았습니다.',
    label: '강의',
    entries: lectures,
    categories: lectureCategories,
    tags: sortedLabels(lectures.flatMap((post) => post.tags)),
  },
}

export type ArticleSection = keyof typeof articleSections

export function filterPosts(posts: readonly Post[], query: string, category: string, tag: string) {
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
