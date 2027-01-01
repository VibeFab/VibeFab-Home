import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/layouts/site-layout'
import { HomePage } from '@/pages/home'
import { ArticleListPage } from '@/pages/article-list'
import { AboutPage } from '@/pages/about'
import { NotFoundPage } from '@/pages/not-found'
import './App.css'

const ArticleDetailPage = lazy(() => import('@/pages/article-detail'))
const ProjectsPage = lazy(() => import('@/pages/projects'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="blog" element={<ArticleListPage section="blog" />} />
          <Route path="blog/:slug" element={
            <Suspense fallback={<p className="site-container page-section" role="status">글을 불러오는 중…</p>}>
              <ArticleDetailPage section="blog" />
            </Suspense>
          } />
          <Route path="lectures" element={<ArticleListPage section="lectures" />} />
          <Route path="lectures/:slug" element={
            <Suspense fallback={<p className="site-container page-section" role="status">강의를 불러오는 중…</p>}>
              <ArticleDetailPage section="lectures" />
            </Suspense>
          } />
          <Route path="projects" element={
            <Suspense fallback={<p className="site-container page-section" role="status">프로젝트를 불러오는 중…</p>}>
              <ProjectsPage />
            </Suspense>
          } />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
