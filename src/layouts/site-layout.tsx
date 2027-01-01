import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Menu, SunMoon, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import { useTheme } from '@/hooks/use-theme'

function Brand({ onClick, showMark = false }: { onClick?: () => void; showMark?: boolean }) {
  return (
    <Link to="/" className="brand" onClick={onClick}>
      {showMark && <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>}
      <span className="brand-wordmark">Vibe<span className="brand-accent">Fab</span></span>
    </Link>
  )
}

function Header({ onNavigate }: { onNavigate?: () => void }) {
  const { key } = useLocation()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === key
  const { theme, toggleTheme } = useTheme()
  const menuButton = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    setOpenOn(null)
    onNavigate?.()
  }

  const links = site.navigation.map(({ to, label }) => (
    <NavLink key={to} to={to} end={to === '/'} onClick={closeMenu}>{label}</NavLink>
  ))

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpenOn(null)
        menuButton.current?.focus()
      }
    }}>
      <div className="site-container header-inner">
        <Brand onClick={closeMenu} />
        <nav className="desktop-nav" aria-label="주 내비게이션">{links}</nav>
        <div className="header-actions">
          <Button variant="ghost" size="icon" className="header-button"
            aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
            onClick={toggleTheme}>
            <SunMoon aria-hidden="true" />
          </Button>
          <Button ref={menuButton} variant="ghost" size="icon" className="menu-toggle"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={open}
            aria-controls="mobile-nav" onClick={() => setOpenOn(open ? null : key)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <nav id="mobile-nav" className="site-container mobile-nav" hidden={!open}
        aria-label="모바일 내비게이션">
        {links}
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <Brand showMark />
        <p>반도체 제조, 현장 엔지니어링, 소프트웨어.</p>
        <Button variant="ghost" onClick={() => window.scrollTo(0, 0)}>
          맨 위로 <ArrowUp />
        </Button>
      </div>
    </footer>
  )
}

export function SiteLayout() {
  const { pathname, hash } = useLocation()
  const lastPath = useRef(pathname)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    if (!hash) {
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#main-content">본문 바로가기</a>
      <Header onNavigate={() => main.current?.focus({ preventScroll: true })} />
      <main id="main-content" ref={main} tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  )
}
