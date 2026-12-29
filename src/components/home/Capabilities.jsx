const placeholderCapabilities = [
  {
    number: '01',
    title: 'Capability title placeholder',
    description: 'Short capability description placeholder.',
  },
  {
    number: '02',
    title: 'Capability title placeholder',
    description: 'Short capability description placeholder.',
  },
  {
    number: '03',
    title: 'Capability title placeholder',
    description: 'Short capability description placeholder.',
  },
]

function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="flex flex-col gap-8"
    >
      <h2
        id="capabilities-heading"
        className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
      >
        Capabilities
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {placeholderCapabilities.map((capability) => (
          <article
            key={capability.number}
            className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6"
          >
            <p className="font-mono text-xs tracking-[0.18em] text-accent">
              {capability.number}
            </p>
            <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
              {capability.title}
            </h3>
            <p className="text-sm leading-relaxed text-secondary">
              {capability.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Capabilities