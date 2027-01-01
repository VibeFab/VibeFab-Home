import { readFile } from 'node:fs/promises'
import { parse } from 'yaml'
import type { Plugin } from 'vite'
import { blogCategories } from '../config/blog-categories.ts'
import { lectureCategories } from '../config/lectures.ts'
import type { Post, Project } from '../types/content.ts'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function requiredText(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${field} 필드에 비어 있지 않은 문자열이 필요합니다.`)
  }
  return value.trim()
}

function readDate(value: unknown): string {
  const date = requiredText(value, 'date')
  const timestamp = Date.parse(date)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(timestamp) ||
      new Date(timestamp).toISOString().slice(0, 10) !== date) {
    throw new Error('date 필드에 YYYY-MM-DD 형식의 유효한 날짜가 필요합니다.')
  }
  return date
}

function readLinks(value: unknown): Project['links'] {
  if (value === undefined) return []
  if (!Array.isArray(value)) throw new Error('links 필드에 배열이 필요합니다.')
  return value.map((link: unknown) => {
    if (!isRecord(link)) throw new Error('links 항목에 label과 url이 필요합니다.')
    const label = requiredText(link.label, 'links.label')
    const url = requiredText(link.url, 'links.url')
    if (!/^https?:\/\//i.test(url) || !URL.canParse(url)) {
      throw new Error('links.url 필드에 HTTP 또는 HTTPS URL이 필요합니다.')
    }
    return { label, url }
  })
}

function parseContent(source: string, folder: string, slug: string): Post | Project {
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  const frontmatter = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(normalized)
  if (!frontmatter) throw new Error('문서 시작 부분에 YAML Frontmatter가 필요합니다.')

  const meta: unknown = parse(frontmatter[1], { schema: 'core' })
  if (!isRecord(meta)) throw new Error('Frontmatter에 필드가 필요합니다.')
  const common = {
    slug,
    title: requiredText(meta.title, 'title'),
    description: requiredText(meta.description, 'description'),
    body: normalized.slice(frontmatter[0].length).trim(),
  }

  if (folder === 'blog' || folder === 'lectures') {
    if (!Array.isArray(meta.tags)) throw new Error('tags 필드에 문자열 배열이 필요합니다.')
    const category = requiredText(meta.category, 'category')
    if (folder === 'blog' && !blogCategories.some(({ name }) => name === category)) {
      throw new Error(`등록되지 않은 블로그 category입니다: ${category}. 사용 가능한 값: ${blogCategories.map(({ name }) => name).join(', ')}`)
    }
    if (folder === 'lectures' && !lectureCategories.includes(category)) {
      throw new Error(`강의 category는 ${lectureCategories.join(' 또는 ')} 중 하나여야 합니다.`)
    }
    return {
      ...common,
      date: readDate(meta.date),
      category,
      tags: [...new Set(meta.tags.map((tag: unknown) => requiredText(tag, 'tags')))],
    }
  }

  if (meta.featured !== undefined && typeof meta.featured !== 'boolean') {
    throw new Error('featured 필드에는 true 또는 false를 사용합니다.')
  }
  return { ...common, featured: meta.featured === true, links: readLinks(meta.links) }
}

export function markdownContent(): Plugin {
  return {
    name: 'vibefab-markdown-content',
    enforce: 'pre',
    async load(id) {
      const [file, query] = id.split('?')
      if (query !== 'vibefab-content') return
      const match = /\/src\/content\/(blog|lectures|projects)\/([^/]+)\.md$/.exec(file)
      if (!match) this.error(`${file}: 지원하지 않는 콘텐츠 경로입니다.`)

      const [, folder, slug] = match
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        this.error(`${file}: 파일 이름에 소문자, 숫자, 하이픈을 사용하세요.`)
      }

      this.addWatchFile(file)
      try {
        const content = parseContent(await readFile(file, 'utf8'), folder, slug)
        return `export default ${JSON.stringify(content)}`
      } catch (error) {
        this.error(`${file}: ${error instanceof Error ? error.message : String(error)}`)
      }
    },
  }
}
