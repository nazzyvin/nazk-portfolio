import { profile } from '../data/profile'
import { Download } from 'lucide-react'

function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
          About
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          {profile.about.intro}
        </p>
        <a
          href="/cv/naz-k-vincent-resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download CV — Naz-k Vincent (PDF, opens in a new tab)"
          className="inline-flex items-center justify-center gap-2 self-start rounded-control border border-border bg-surface px-5 py-3 text-sm font-medium text-primary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Download CV
          <Download size={16} aria-hidden="true" />
        </a>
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
          {profile.about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="max-w-2xl text-base leading-relaxed text-secondary"
            >
              {paragraph}
            </p>
          ))}
        </section>
        <aside
          aria-labelledby="glance-heading"
          className="flex flex-col gap-5 self-start rounded-card border border-border bg-surface p-6 lg:col-span-5"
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
                Role
              </dt>
              <dd className="text-sm leading-relaxed text-primary">
                {profile.title}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-b border-border pb-4 last:border-b-0 last:pb-0">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Currently
              </dt>
              <dd className="text-sm leading-relaxed text-primary">
                {profile.experience[0].role} · {profile.experience[0].company}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <section
        aria-labelledby="beyond-heading"
        className="grid gap-6 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-5">
          <h2
            id="beyond-heading"
            className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
          >
            Beyond development
          </h2>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-secondary lg:col-span-7">
          {profile.about.beyond}
        </p>
      </section>

      <section
        aria-labelledby="experience-heading"
        className="flex flex-col gap-6"
      >
        <h2
          id="experience-heading"
          className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
        >
          Experience
        </h2>

        {profile.experience.map((job) => (
          <article
            key={`${job.company}-${job.role}`}
            className="flex flex-col gap-5 rounded-card border border-border bg-surface p-6 sm:p-8"
          >
            <header className="flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
                  {job.role}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {job.status}
                </p>
              </div>
              <p className="text-sm font-medium text-primary">{job.company}</p>
              <p className="font-mono text-xs tracking-[0.06em] text-muted">
                {job.location} · {job.period}
              </p>
            </header>

            <p className="max-w-3xl text-base leading-relaxed text-secondary">
              {job.summary}
            </p>

            <ul className="flex list-disc flex-col gap-2.5 pl-5 text-sm leading-relaxed text-secondary marker:text-accent">
              {job.contributions.map((contribution, index) => (
                <li key={index}>{contribution}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section
        aria-labelledby="education-heading"
        className="flex flex-col gap-6"
      >
        <h2
    id="education-heading"
    className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
  >
    Education and training
  </h2>

    <div className="grid gap-4 md:grid-cols-2">
      {profile.education.map((item) => (
        <article
          key={item.institution}
          className="flex flex-col gap-2 rounded-card border border-border bg-surface p-6"
        >
          <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
            {item.institution}
          </h3>
          <p className="text-sm font-medium text-primary">{item.credential}</p>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {item.period}
          </p>
        </article>
      ))}
    </div>
      </section>
    </div>
  )
}

export default AboutPage