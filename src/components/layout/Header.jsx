import { Link, NavLink } from 'react-router'
import Container from './Container'
import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../../theme/ThemeContext'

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
  const { theme, toggleTheme } = useTheme()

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
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
          <Link
            to="/"
            className="font-display text-xl font-semibold tracking-tight text-primary"
          >
            NKV<span className="text-accent">.</span>
          </Link>
          <div className="flex flex-wrap items-center gap-5">
            <nav
              aria-label="Primary"
              className="hidden items-center gap-5 text-sm font-medium md:flex"
            >
              {navLinks.map((link) =>
                link.section ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="text-secondary hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      isActive
                        ? 'text-accent underline decoration-2 underline-offset-4'
                        : 'text-secondary hover:text-primary'
                    }
                  >
                    {link.label}
                  </NavLink>
                ),
              )}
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
            {navLinks.map((link) =>
              link.section ? (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-control px-3 py-2.5 text-secondary hover:text-primary"
                >
                  {link.label}
                </Link>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-control px-3 py-2.5 ${
                      isActive
                        ? 'bg-elevated text-accent underline decoration-2 underline-offset-4'
                        : 'text-secondary hover:text-primary'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
