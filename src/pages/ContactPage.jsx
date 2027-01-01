import { profile } from '../data/profile'
import { contactLinks } from '../data/socialLinks'
import SocialIcon from '../components/ui/SocialIcon'

function ContactPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Contact
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
          {profile.contact.heading}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          {profile.contact.copy}
        </p>
      </header>

      <section
        aria-labelledby="contact-links-heading"
        className="flex flex-col gap-6"
      >
        <h2
          id="contact-links-heading"
          className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
        >
          Get in touch
        </h2>

        <ul className="grid gap-4 lg:grid-cols-3">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                aria-label={
                  link.external
                    ? `${link.label}: ${link.value} (opens in a new tab)`
                    : `${link.label}: ${link.value}`
                }
                className="group flex h-full items-center gap-4 rounded-card border border-border bg-surface p-5 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-border bg-elevated text-secondary group-hover:border-accent group-hover:text-accent">
                  <SocialIcon name={link.icon} />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    {link.label}
                  </span>
                  <span className="break-all text-sm font-medium text-primary group-hover:text-accent">
                    {link.value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default ContactPage