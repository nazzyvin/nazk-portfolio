import { Link, useLocation } from 'react-router'
import Container from './Container'
import { socialLinks } from '../../data/socialLinks'
import SocialIcon from '../ui/SocialIcon'
import { ArrowUp } from 'lucide-react'
import { useHomeNavigation } from '../../hooks/useHomeNavigation'
import { useHomeActiveSection } from '../../hooks/useHomeActiveSection'
import { isNavLinkActive } from '../../utils/navActive'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/#contact', label: 'Contact', section: true },
]

function Footer() {
  const location = useLocation()
  const activeHomeSection = useHomeActiveSection()
  const handleHomeClick = useHomeNavigation()

  return (
    <footer className="site-chrome border-t border-border bg-background">
      <Container>
        <div className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="font-display text-lg font-semibold text-primary"
          >
            NKV<span className="text-accent">.</span>
          </Link>
          <nav
            aria-label="Footer"
            className="flex items-center gap-5 text-sm text-secondary"
          >
            {footerLinks.map((link) => {
              const isActive = isNavLinkActive(link, location, activeHomeSection)

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={link.to === '/' ? handleHomeClick : undefined}
                  aria-current={
                    isActive ? (link.section ? 'location' : 'page') : undefined
                  }
                  className={`rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    isActive
                      ? 'text-accent underline decoration-2 underline-offset-4'
                      : 'text-secondary hover:text-accent'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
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
