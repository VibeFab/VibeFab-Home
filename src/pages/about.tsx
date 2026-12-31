import { PageHeading } from '@/components/page-heading'
import { profile } from '@/content/profile'
import { usePageMeta } from '@/hooks/use-page-meta'

export function AboutPage() {
  usePageMeta('About', profile.introduction)

  return (
    <div className="site-container page-section">
      <div className="reading-width">
        <PageHeading title="About" description={profile.introduction} />
        {profile.experience.length > 0 && (
          <section className="about-section">
            <h2>경력</h2>
            <ul>{profile.experience.map(({ title, description }) => (
              <li key={title}><strong>{title}</strong><p>{description}</p></li>
            ))}</ul>
          </section>
        )}
        <section className="about-section">
          <h2>VibeFab 기술 스택</h2>
          <ul className="tag-list">{profile.stack.map((name) => <li key={name}>{name}</li>)}</ul>
        </section>
        {profile.awards.length > 0 && (
          <section className="about-section">
            <h2>수상 이력</h2>
            <ul>{profile.awards.map(({ title, description }) => (
              <li key={title}><strong>{title}</strong><p>{description}</p></li>
            ))}</ul>
          </section>
        )}
      </div>
    </div>
  )
}
