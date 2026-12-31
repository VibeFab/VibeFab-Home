import { BriefcaseBusiness, GitFork, Mail } from 'lucide-react'
import profileAvatar from '@/assets/profile-avatar.webp'
import { PageHeading } from '@/components/page-heading'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import { profile } from '@/content/profile'
import { useFragmentScroll } from '@/hooks/use-fragment-scroll'
import { usePageMeta } from '@/hooks/use-page-meta'

const contactIcons = { GitHub: GitFork, LinkedIn: BriefcaseBusiness }

function DatedList({ entries }: { entries: { period: string; name: string }[] }) {
  return (
    <ul className="about-items">
      {entries.map(({ period, name }) => (
        <li key={name} className="about-dated-item">
          <span className="about-label">{period}</span>
          <span lang="en">{name}</span>
        </li>
      ))}
    </ul>
  )
}

export function AboutPage() {
  usePageMeta('About', `${profile.name} · ${profile.roles.join(' & ')} · ${profile.organization}, ${profile.location}`)
  useFragmentScroll()

  return (
    <div className="site-container page-section">
      <div className="reading-width">
        <PageHeading title="About" description={site.description} />
        <section className="about-section about-profile" aria-labelledby="profile-name">
          <img className="about-avatar" src={profileAvatar} alt="장용철 프로필 일러스트"
            width={144} height={144} />
          <div>
            <h2 id="profile-name">{profile.name}</h2>
            <p className="about-role" lang="en">
              {profile.roles.map((role) => <span key={role}>{role}</span>)}
            </p>
            <p className="about-label" lang="en">
              {profile.organization}<br />
              {profile.location}
            </p>
          </div>
          <ul className="about-contact" role="list" aria-label="연락처">
            <li>
              <Button variant="outline" size="lg" nativeButton={false}
                render={<a href={`mailto:${profile.email}`} />}>
                <Mail aria-hidden="true" /> Gmail
              </Button>
            </li>
            {profile.links.map(({ name, url }) => {
              const Icon = contactIcons[name]
              return (
                <li key={name}>
                  <Button variant="outline" size="lg" nativeButton={false} render={<a href={url} />}>
                    <Icon aria-hidden="true" /> {name}
                  </Button>
                </li>
              )
            })}
          </ul>
        </section>
        <section className="about-section" aria-labelledby="personal-data">
          <h2 id="personal-data">학력 및 경력</h2>
          <DatedList entries={profile.experience} />
        </section>
        <section className="about-section" aria-labelledby="main-project">
          <h2 id="main-project">주요 프로젝트</h2>
          <ul className="about-items" lang="en">
            {profile.projects.map(({ year, field, name, description }) => (
              <li key={name}>
                <p className="about-label">{year} · {field}</p>
                <h3>{name}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="about-section" aria-labelledby="lectures">
          <h2 id="lectures">강의</h2>
          <DatedList entries={profile.lectures} />
        </section>
        <section className="about-section" aria-labelledby="awards">
          <h2 id="awards">수상 이력</h2>
          <ul className="about-items">
            {profile.awards.map(({ year, name, host, topic, award }) => (
              <li key={name}>
                <h3 lang="en">{year} {name}</h3>
                <dl className="about-award">
                  <div><dt>주최</dt><dd lang="en">{host}</dd></div>
                  <div><dt>주제</dt><dd lang="en">{topic}</dd></div>
                  <div><dt>수상</dt><dd lang="en">{award}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        </section>
        <section className="about-section" aria-labelledby="my-tech-stack">
          <h2 id="my-tech-stack">기술 스택</h2>
          <div className="about-stack" lang="en">
            {profile.stack.map(({ title, badges }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul className="about-badges" role="list">
                  {badges.map(({ name, path }) => (
                    <li key={name}>
                      <img src={`https://img.shields.io/badge/${path}`} alt={name} height={20} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
