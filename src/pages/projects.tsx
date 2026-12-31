import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { Markdown } from '@/components/markdown'
import { PageHeading } from '@/components/page-heading'
import { Card, CardContent } from '@/components/ui/card'
import { useFragmentScroll } from '@/hooks/use-fragment-scroll'
import { usePageMeta } from '@/hooks/use-page-meta'
import { projects } from '@/lib/content'

const description = '문제를 정의하고 설계와 구현으로 연결한 프로젝트를 소개합니다.'

export default function ProjectsPage() {
  usePageMeta('Projects', description)
  useFragmentScroll()
  return (
    <div className="site-container page-section">
      <PageHeading title="Projects" description={description} />
      <div className="project-list">
        {projects.map((project) => (
          <article id={project.slug} key={project.slug} className="reading-width">
            <Card className="project-detail-card">
              <CardContent>
                <span className="project-icon"><FolderGit2 aria-hidden="true" /></span>
                <h2>{project.title}</h2>
                <p className="project-description">{project.description}</p>
                <Markdown body={project.body} />
                {project.links.length > 0 && <ul className="project-links">
                  {project.links.map(({ url, label }) => (
                    <li key={`${url}:${label}`}><a className="text-link" href={url}>{label} <ArrowUpRight /></a></li>
                  ))}
                </ul>}
              </CardContent>
            </Card>
          </article>
        ))}
      </div>
      {!projects.length && <p className="empty-state">아직 등록된 프로젝트가 없습니다.</p>}
    </div>
  )
}
