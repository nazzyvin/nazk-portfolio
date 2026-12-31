import { Link } from 'react-router'
import { profile } from '../../data/profile'

function ContactCta() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="rounded-card border border-border bg-surface p-6 sm:p-10"
    >
      <div className="flex flex-col items-start gap-5">
        <h2
          id="contact-cta-heading"
          className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
        >
          {profile.contact.heading}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
          {profile.contact.copy}
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-medium text-background hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Get in touch
        </Link>
      </div>
    </section>
  )
}

export default ContactCta