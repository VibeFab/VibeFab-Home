import { ArrowRight, BookOpen, FolderGit2, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PostCard, ProjectCard } from '@/components/content-cards'
import { Button } from '@/components/ui/button'
import { WaferToHbm } from '@/components/wafer-to-hbm'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/use-page-meta'
import { posts, projects } from '@/lib/content'

const latest = posts.slice(0, 3)
const featured = projects.filter((project) => project.featured).slice(0, 3)

export function HomePage() {
  usePageMeta()

  return (
    <>
      <section className="home-hero">
        <div className="site-container hero-inner">
          <div className="hero-copy">
            <h1>제조 현장의 문제를<br /> <span>SW와 AI로 풉니다.</span></h1>
            <p>
              <span className="brand-wordmark">Vibe</span> Coding으로 생각하고 기록하며,<br />
              반도체 제조 <span className="brand-wordmark brand-accent">Fab</span>의 경험과 지식을 공유합니다.
            </p>
            <div className="hero-actions">
              <Button size="lg" render={<Link to="/blog" />} nativeButton={false}>
                블로그 읽기 <BookOpen aria-hidden="true" />
              </Button>
              <Button size="lg" variant="outline" render={<Link to="/lectures" />} nativeButton={false}>
                강의 참여하기 <GraduationCap aria-hidden="true" />
              </Button>
              <Button size="lg" variant="outline" render={<Link to="/projects" />} nativeButton={false}>
                프로젝트 보기 <FolderGit2 aria-hidden="true" />
              </Button>
            </div>
          </div>
          <WaferToHbm />
        </div>
      </section>

      <div className="topic-bar">
        <ul className="site-container topic-list">
          {site.topics.map(({ icon: Icon, label }) => (
            <li key={label}><Icon aria-hidden="true" />{label}</li>
          ))}
        </ul>
      </div>

      <div className="site-container home-content">
        <section aria-labelledby="recent-posts">
          <div className="section-heading">
            <h2 id="recent-posts">최신 게시글</h2>
            <Link className="text-link" to="/blog">모든 글 보기 <ArrowRight /></Link>
          </div>
          {latest.length ? <div className="post-grid">
            {latest.map((post) => <PostCard key={post.slug} post={post} href={`/blog/${post.slug}`} />)}
          </div> : <p className="empty-state">아직 등록된 게시글이 없습니다.</p>}
        </section>
        <section aria-labelledby="featured-projects">
          <div className="section-heading">
            <h2 id="featured-projects">주요 프로젝트</h2>
            <Link className="text-link" to="/projects">모든 프로젝트 보기 <ArrowRight /></Link>
          </div>
          {featured.length ? <div className="project-list">
            {featured.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div> : <p className="empty-state">아직 등록된 주요 프로젝트가 없습니다.</p>}
        </section>
      </div>
    </>
  )
}
