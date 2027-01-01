import { ArrowRight, ArrowUpRight, FolderGit2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { formatDate } from '@/lib/content'
import type { Post, Project } from '@/types/content'

export function PostCard({ post, href }: { post: Post; href: string }) {
  return (
    <Card className="content-card">
      <CardContent className="post-card-content">
        <div className="card-meta">
          <span className="category-label">{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
        <h3><Link className="card-title-link" to={href}>{post.title}</Link></h3>
        <p>{post.description}</p>
        <div className="card-bottom">
          <ul className="tag-list" aria-label="태그">
            {post.tags.map((tag) => <li key={tag}>#{tag}</li>)}
          </ul>
          <ArrowUpRight aria-hidden="true" className="card-arrow" />
        </div>
      </CardContent>
    </Card>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="content-card">
      <CardContent className="project-card-content">
        <div className="project-icon"><FolderGit2 aria-hidden="true" /></div>
        <div>
          <h3><Link className="card-title-link" to={`/projects#${project.slug}`}>{project.title}</Link></h3>
          <p>{project.description}</p>
        </div>
        <ArrowRight className="card-arrow" aria-hidden="true" />
      </CardContent>
    </Card>
  )
}
