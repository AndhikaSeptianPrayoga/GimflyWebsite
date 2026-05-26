import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

export function Header() {
  const { pathname, hash } = useLocation()

  // Scroll to hash if present when location changes
  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else if (pathname !== '/') {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  const getLink = (anchor: string) => {
    return pathname === '/' ? anchor : `/${anchor}`
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <img
            src="/images/Logo.png"
            alt="GIMFLY STUDIO logo"
            className="brand-logo"
          />
          <div className="brand-text">
            <span className="brand-name">GIMFLY STUDIO</span>
            <span className="brand-tagline">Indie game developer studio</span>
          </div>
        </div>
        <nav className="nav">
          <Link to={getLink('#who-we-are')}>Studio</Link>
          <Link to={getLink('#game')}>Game</Link>
          <Link to="/academy">Academy</Link>
          <Link to="/news">News</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to={getLink('#team')}>Team</Link>
          <Link to={getLink('#contact')}>Contact</Link>
        </nav>
      </div>
    </header>
  )
}
