function ContactPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
          Contact
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          Contact introduction placeholder.
        </p>
      </header>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <section
          aria-labelledby="get-in-touch-heading"
          className="flex flex-col gap-5 lg:col-span-7"
        >
          <h2
            id="get-in-touch-heading"
            className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
          >
            Get in touch
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-secondary">
            Contact paragraph placeholder one.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-secondary">
            Contact paragraph placeholder two.
          </p>
        </section>
        <aside
          aria-labelledby="contact-details-heading"
          className="flex flex-col gap-5 rounded-card border border-border bg-surface p-6 lg:col-span-5"
        >
          <h2
            id="contact-details-heading"
            className="font-display text-xl font-semibold tracking-tight text-primary"
          >
            Contact details
          </h2>
          <p className="text-sm leading-relaxed text-secondary">
            Contact details placeholder.
          </p>
        </aside>
      </div>
    </div>
  )
}

export default ContactPage