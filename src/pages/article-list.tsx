import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { PostCard } from '@/components/content-cards'
import { PageHeading } from '@/components/page-heading'
import { Button } from '@/components/ui/button'
import { blogCategories } from '@/config/blog-categories'
import { usePageMeta } from '@/hooks/use-page-meta'
import { articleSections, filterPosts, type ArticleSection } from '@/lib/content'

export function ArticleListPage({ section }: { section: ArticleSection }) {
  const { title, description, label, entries, categories, tags } = articleSections[section]
  const subject = section === 'blog' ? '게시글이' : '강의가'
  usePageMeta(title, description)
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const requestedCategory = params.get('category') ?? ''
  const blogCategoryName = requestedCategory === 'Manufacturing AI' ? 'Agentic AI' : requestedCategory
  const blogCategory = section === 'blog'
    ? blogCategories.find(({ name }) => name === blogCategoryName)
    : undefined
  const category = section === 'blog' ? blogCategory?.name ?? '' : requestedCategory
  const tag = params.get('tag') ?? ''
  const results = filterPosts(entries, query, category, tag)

  function updateFilter(key: string, value: string, replace = false) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace, preventScrollReset: true })
  }

  function resetFilters() {
    const next = new URLSearchParams(params)
    for (const key of ['q', 'category', 'tag']) next.delete(key)
    setParams(next, { preventScrollReset: true })
  }

  return (
    <div className="site-container page-section">
      <PageHeading title={title} description={description} />
      <div className="filter-bar" role="search" aria-label={`${label} 검색과 필터`}>
        <label className="search-field">
          <span>검색</span>
          <span className="search-input">
            <Search aria-hidden="true" />
            <input type="search" value={query} placeholder="제목, 설명, 태그 검색"
              onChange={(event) => updateFilter('q', event.target.value, true)} />
          </span>
        </label>
        <label>
          <span>카테고리</span>
          <select value={category} onChange={(event) => updateFilter('category', event.target.value)}>
            <option value="">모든 카테고리</option>
            {category && !categories.includes(category) && <option value={category}>{category}</option>}
            {categories.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label>
          <span>태그</span>
          <select value={tag} onChange={(event) => updateFilter('tag', event.target.value)}>
            <option value="">모든 태그</option>
            {tag && !tags.includes(tag) && <option value={tag}>{tag}</option>}
            {tags.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <Button variant="outline" disabled={!query && !requestedCategory && !tag} onClick={resetFilters}>초기화</Button>
      </div>
      {blogCategory && <div className="category-guide">
        <p>{blogCategory.description}</p>
        <p><strong>주요 기술</strong> {blogCategory.technologies.join(', ')}</p>
      </div>}
      <h2 className="sr-only">검색 결과</h2>
      <p className="result-count" role="status">{label} {results.length}개</p>
      <div className="post-grid">
        {results.map((post) => (
          <PostCard key={post.slug} post={post} href={`/${section}/${post.slug}`} />
        ))}
      </div>
      {!results.length && <p className="empty-state">
        {query || category || tag ? `검색 조건에 맞는 ${subject} 없습니다.` : `아직 등록된 ${subject} 없습니다.`}
      </p>}
    </div>
  )
}
