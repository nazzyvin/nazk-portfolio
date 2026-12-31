import { Link } from 'react-router'
import Container from './Container'
import { socialLinks } from '../../data/socialLinks'
import SocialIcon from '../ui/SocialIcon'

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
                className="rounded-control hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-4 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">
            © 2026 Naz-k Vincent. All rights reserved.
          </p>

          <ul aria-label="Social links" className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={
                    link.external
                      ? `${link.label} (opens in a new tab)`
                      : link.label
                  }
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-secondary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <SocialIcon name={link.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
