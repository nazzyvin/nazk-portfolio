import { Link } from 'react-router'
import Container from './Container'

const footerLinks = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Footer() {
  return (
    <footer className="border-t border-border">
      <Container>
        <div className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/"
            className="font-display text-lg font-semibold text-primary"
          >
            NK<span className="text-accent">.</span>
          </Link>
          <nav
            aria-label="Footer"
            className="flex items-center gap-5 text-sm text-secondary"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
