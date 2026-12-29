import { Link, NavLink } from 'react-router'
import Container from './Container'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../theme/ThemeContext'

function Header() {
  const { theme, toggleTheme } = useTheme()
  return (
    <header className="border-b border-border">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
          <Link
            to="/"
            className="font-display text-xl font-semibold tracking-tight text-primary"
          >
            NK.
          </Link>
          <div className="flex flex-wrap items-center gap-5">
            <nav
              aria-label="Primary"
              className="flex items-center gap-5 text-sm font-medium"
            >
              <NavLink
                to="/work"
                className={({ isActive }) =>
                  isActive
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                }
              >
                Work
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                }
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                }
              >
                Contact
              </NavLink>
            </nav>

            <button type="button" onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-secondary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {theme === 'dark' ? (
                  <Sun size={16} aria-hidden="true" />
                ) : (
                  <Moon size={16} aria-hidden="true" />
                )}
            </button>
          </div>
        </div>
      </Container>
    </header>
  )
}

export default Header
