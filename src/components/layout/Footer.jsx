import { Link, NavLink } from 'react-router'
import Container from './Container'
import { socialLinks } from '../../data/socialLinks'
import SocialIcon from '../ui/SocialIcon'
import { ArrowUp } from 'lucide-react'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/#contact', label: 'Contact', section: true },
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
            NKV<span className="text-accent">.</span>
          </Link>
          <nav
            aria-label="Footer"
            className="flex items-center gap-5 text-sm text-secondary"
          >
            {footerLinks.map((link) =>
              link.section ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="rounded-control text-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {link.label}
                </Link>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                      isActive
                        ? 'text-accent'
                        : 'text-secondary hover:text-accent'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>
        </div>
        <div className="flex flex-col gap-4 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">
            © 2027 Naz-k Vincent. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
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
            <span aria-hidden="true" className="h-6 w-px bg-border" />
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-secondary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
