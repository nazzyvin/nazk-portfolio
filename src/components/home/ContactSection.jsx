import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { profile } from '../../data/profile'
import { socialLinks } from '../../data/socialLinks'
import { useSectionScroll } from '../../hooks/useSectionScroll'
import SocialIcon from '../ui/SocialIcon'

function ContactSection() {
  const sectionRef = useRef(null)
  const [copyStatus, setCopyStatus] = useState('idle')

  useSectionScroll(sectionRef, '#contact')

  useEffect(() => {
    if (copyStatus === 'idle') return

    const timer = window.setTimeout(() => setCopyStatus('idle'), 2000)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable')
      }

      await navigator.clipboard.writeText(profile.contact.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="flex flex-col gap-6 scroll-mt-24"
    >
      <div className="flex flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Contact
        </p>
        <h2
          id="contact-heading"
          className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
        >
          {profile.contact.heading}
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          {profile.contact.copy}
        </p>
      </div>

      <div className="flex flex-col items-start gap-4">
        <a
          href={`mailto:${profile.contact.email}`}
          className="max-w-full font-display text-xl font-semibold tracking-tight text-accent [overflow-wrap:anywhere] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-3xl md:text-4xl"
        >
          {profile.contact.email}
        </a>

        <div className="flex flex-col items-start gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-control border border-border bg-surface px-4 py-2 text-sm font-medium text-primary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {copyStatus === 'copied' ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            {copyStatus === 'copied' ? 'Copied' : 'Copy email'}
          </button>

          <p
            role="status"
            aria-live="polite"
            className="min-h-[1.25rem] font-mono text-xs text-muted"
          >
            {copyStatus === 'copied'
              ? 'Email copied to clipboard.'
              : copyStatus === 'failed'
                ? "Couldn't copy automatically. Please select and copy the email above."
                : ''}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {socialLinks
          .filter((link) => link.external)
          .map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} (opens in a new tab)`}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <SocialIcon name={link.icon} />
              {link.label}
            </a>
          ))}
      </div>
    </section>
  )
}

export default ContactSection
