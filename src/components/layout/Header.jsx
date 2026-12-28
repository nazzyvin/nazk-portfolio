import { Link, NavLink } from 'react-router'
import Container from './Container'

function Header() {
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
        </div>
      </Container>
    </header>
  )
}

export default Header
