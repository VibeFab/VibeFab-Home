import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/layouts/site-layout'
import { HomePage } from '@/pages/home'
import { BlogPage } from '@/pages/blog'
import { AboutPage } from '@/pages/about'
import { NotFoundPage } from '@/pages/not-found'
import './App.css'

const BlogDetailPage = lazy(() => import('@/pages/blog-detail'))
const ProjectsPage = lazy(() => import('@/pages/projects'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={
            <Suspense fallback={<p className="site-container page-section" role="status">글을 불러오는 중…</p>}>
              <BlogDetailPage />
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
