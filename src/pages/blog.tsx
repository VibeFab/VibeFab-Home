import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { PostCard } from '@/components/content-cards'
import { PageHeading } from '@/components/page-heading'
import { Button } from '@/components/ui/button'
import { usePageMeta } from '@/hooks/use-page-meta'
import { categories, filterPosts, tags } from '@/lib/content'

const description = '반도체 제조, 현장 엔지니어링, AI와 소프트웨어 개발에 관한 기록입니다.'

export function BlogPage() {
  usePageMeta('Blog', description)
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const tag = params.get('tag') ?? ''
  const results = filterPosts(query, category, tag)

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
      <PageHeading title="Blog" description={description} />
      <div className="filter-bar" role="search" aria-label="게시글 검색과 필터">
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
        <Button variant="outline" disabled={!query && !category && !tag} onClick={resetFilters}>초기화</Button>
      </div>
      <h2 className="sr-only">검색 결과</h2>
      <p className="result-count" role="status">게시글 {results.length}개</p>
      <div className="post-grid">
        {results.map((post) => <PostCard key={post.slug} post={post} />)}
      </div>
      {!results.length && <p className="empty-state">
        {query || category || tag ? '검색 조건에 맞는 게시글이 없습니다.' : '아직 등록된 게시글이 없습니다.'}
      </p>}
    </div>
  )
}
