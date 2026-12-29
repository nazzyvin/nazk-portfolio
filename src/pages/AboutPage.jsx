function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
          About
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          About introduction placeholder.
        </p>
      </header>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <section
          aria-labelledby="background-heading"
          className="flex flex-col gap-5 lg:col-span-7"
        >
          <h2
            id="background-heading"
            className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
          >
            Background
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-secondary">
            Background paragraph placeholder one.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-secondary">
            Background paragraph placeholder two.
          </p>
        </section>
        <aside
          aria-labelledby="glance-heading"
          className="flex flex-col gap-5 rounded-card border border-border bg-surface p-6 lg:col-span-5"
        >
          <h2
            id="glance-heading"
            className="font-display text-xl font-semibold tracking-tight text-primary"
          >
            At a glance
          </h2>
          <dl className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 border-b border-border pb-4 last:border-b-0 last:pb-0">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Detail label placeholder
              </dt>
              <dd className="text-sm text-primary">Detail value placeholder</dd>
            </div>
            <div className="flex flex-col gap-1 border-b border-border pb-4 last:border-b-0 last:pb-0">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Detail label placeholder
              </dt>
              <dd className="text-sm text-primary">Detail value placeholder</dd>
            </div>
            <div className="flex flex-col gap-1 border-b border-border pb-4 last:border-b-0 last:pb-0">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Detail label placeholder
              </dt>
              <dd className="text-sm text-primary">Detail value placeholder</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  )
}

export default AboutPage