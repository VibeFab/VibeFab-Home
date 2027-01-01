import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Markdown } from '@/components/markdown'
import { useFragmentScroll } from '@/hooks/use-fragment-scroll'
import { usePageMeta } from '@/hooks/use-page-meta'
import { articleSections, formatDate, type ArticleSection } from '@/lib/content'
import type { Post } from '@/types/content'
import { NotFoundPage } from './not-found'

function Article({ section, post, older, newer }: {
  section: ArticleSection
  post: Post
  older?: Post
  newer?: Post
}) {
  const basePath = `/${section}`
  const { label } = articleSections[section]
  const adjacentLabel = section === 'blog' ? '글' : label
  usePageMeta(post.title, post.description)
  useFragmentScroll()

  function filterLink(key: string, value: string) {
    return `${basePath}?${new URLSearchParams({ [key]: value })}`
  }

  return (
    <article className="site-container page-section article-page">
      <Link to={basePath} className="text-link article-back"><ArrowLeft /> {label} 목록</Link>
      <header className="article-heading">
        <div className="card-meta">
          <Link className="category-label" to={filterLink('category', post.category)}>{post.category}</Link>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        <ul className="tag-list" aria-label="태그">
          {post.tags.map((tag) => <li key={tag}><Link to={filterLink('tag', tag)}>#{tag}</Link></li>)}
        </ul>
      </header>
      <Markdown body={post.body} contents />
      {(older || newer) && <nav className="article-pagination" aria-label={`이전 및 다음 ${label}`}>
        {older && <Link className="adjacent-link older-link" to={`${basePath}/${older.slug}`}>
          <span><ArrowLeft /> 이전 {adjacentLabel}</span>
          <strong>{older.title}</strong>
        </Link>}
        {newer && <Link className="adjacent-link newer-link" to={`${basePath}/${newer.slug}`}>
          <span>다음 {adjacentLabel} <ArrowRight /></span>
          <strong>{newer.title}</strong>
        </Link>}
      </nav>}
    </article>
  )
}

export default function ArticleDetailPage({ section }: { section: ArticleSection }) {
  const { slug } = useParams()
  const { entries } = articleSections[section]
  const index = entries.findIndex((post) => post.slug === slug)
  if (index === -1) return <NotFoundPage />
  return <Article section={section} post={entries[index]} older={entries[index + 1]} newer={entries[index - 1]} />
}
