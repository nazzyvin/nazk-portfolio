import { Link, useLocation } from 'react-router'
import Container from './Container'
import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../../theme/ThemeContext'
import { useHomeNavigation } from '../../hooks/useHomeNavigation'
import { useHomeActiveSection } from '../../hooks/useHomeActiveSection'
import { isNavLinkActive } from '../../utils/navActive'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/#skills', label: 'Skills', section: true },
  { to: '/about', label: 'About' },
  { to: '/#contact', label: 'Contact', section: true },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const location = useLocation()
  const activeHomeSection = useHomeActiveSection()
  const { theme, toggleTheme } = useTheme()
  const handleHomeClick = useHomeNavigation(() => setIsMenuOpen(false))

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  return (
    <header className="site-chrome sticky top-0 z-40 bg-background/70 backdrop-blur">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="font-display text-xl font-semibold tracking-tight text-primary"
          >
            NKV<span className="text-accent">.</span>
          </Link>
          <div className="flex flex-wrap items-center gap-5">
            <nav
              aria-label="Primary"
              className="hidden items-center gap-5 text-sm font-medium md:flex"
            >
              {navLinks.map((link) => {
                const isActive = isNavLinkActive(link, location, activeHomeSection)

                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={link.to === '/' ? handleHomeClick : undefined}
                    aria-current={
                      isActive ? (link.section ? 'location' : 'page') : undefined
                    }
                    className={
                      isActive
                        ? 'text-accent underline decoration-2 underline-offset-4'
                        : 'text-secondary hover:text-primary'
                    }
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-secondary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {theme === 'dark' ? (
                <Sun size={16} aria-hidden="true" />
              ) : (
                <Moon size={16} aria-hidden="true" />
              )}
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-secondary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            >
              {isMenuOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Menu size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="absolute right-0 top-full z-50 w-64 max-w-[calc(100vw-1.5rem)] border-b border-l border-border bg-surface p-3 text-sm font-medium shadow-md animate-menu-in motion-reduce:animate-none md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = isNavLinkActive(link, location, activeHomeSection)

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={
                    link.to === '/'
                      ? handleHomeClick
                      : () => setIsMenuOpen(false)
                  }
                  aria-current={
                    isActive ? (link.section ? 'location' : 'page') : undefined
                  }
                  className={`rounded-control px-3 py-2.5 ${
                    isActive
                      ? 'bg-elevated text-accent underline decoration-2 underline-offset-4'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
