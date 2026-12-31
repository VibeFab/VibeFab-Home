import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Markdown } from '@/components/markdown'
import { useFragmentScroll } from '@/hooks/use-fragment-scroll'
import { usePageMeta } from '@/hooks/use-page-meta'
import { formatDate, posts } from '@/lib/content'
import type { Post } from '@/types/content'
import { NotFoundPage } from './not-found'

function filterLink(key: string, value: string) {
  return `/blog?${new URLSearchParams({ [key]: value })}`
}

function Article({ post, older, newer }: { post: Post; older?: Post; newer?: Post }) {
  usePageMeta(post.title, post.description)
  useFragmentScroll()

  return (
    <article className="site-container page-section article-page">
      <Link to="/blog" className="text-link article-back"><ArrowLeft /> 게시글 목록</Link>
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
      {(older || newer) && <nav className="article-pagination" aria-label="인접 게시글">
        {older && <Link className="adjacent-link older-link" to={`/blog/${older.slug}`}>
          <span><ArrowLeft /> 이전 글</span>
          <strong>{older.title}</strong>
        </Link>}
        {newer && <Link className="adjacent-link newer-link" to={`/blog/${newer.slug}`}>
          <span>다음 글 <ArrowRight /></span>
          <strong>{newer.title}</strong>
        </Link>}
      </nav>}
    </article>
  )
}

export default function BlogDetailPage() {
  const { slug } = useParams()
  const index = posts.findIndex((post) => post.slug === slug)
  if (index === -1) return <NotFoundPage />
  return <Article post={posts[index]} older={posts[index + 1]} newer={posts[index - 1]} />
}
