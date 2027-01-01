import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'

function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <section className="flex flex-col items-start gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          Not found
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">Project not found</h1>
        <p className="max-w-xl text-base leading-relaxed text-secondary">No project matches this URL yet.</p>
        <Link
          to="/work"
          className="font-mono text-xs uppercase tracking-[0.18em] text-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Back to work
        </Link>
      </section>
    )
  }

  const overviewParagraphs = project.caseStudy?.overview ?? [project.summary]
  const caseStudySections = project.caseStudy?.sections ?? []

  return (
    <article className="flex flex-col gap-8">
      <header className="flex flex-col items-start gap-4">
        <Link
          to="/work"
          className="font-mono text-xs uppercase tracking-[0.18em] text-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Back to work
        </Link>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          {project.category}
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
          {project.title}
        </h1>
        <p className="font-mono text-xs tracking-[0.08em] text-muted">
          {project.subtitle}
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          {project.summary}
        </p>
      </header>

      {project.image ? (
        <figure className="aspect-[16/9] overflow-hidden rounded-card border border-border bg-elevated">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="h-full w-full object-cover"
          />
        </figure>
      ) : (
        <div
          aria-hidden="true"
          className="aspect-[16/9] overflow-hidden rounded-card border border-border bg-elevated"
        />
      )}

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <section aria-labelledby="overview-heading" className="flex flex-col gap-4">
            <h2
              id="overview-heading"
              className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
            >
              Overview
            </h2>
            {overviewParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-2xl text-base leading-relaxed text-secondary"
              >
                {paragraph}
              </p>
            ))}
          </section>

          {caseStudySections.map((section, index) => (
            <section
              key={section.heading}
              aria-labelledby={`case-study-section-${index}`}
              className="flex flex-col gap-4"
            >
              <h2
                id={`case-study-section-${index}`}
                className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
              >
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className="max-w-2xl text-base leading-relaxed text-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside
          aria-labelledby="details-heading"
          className="flex flex-col gap-5 self-start rounded-card border border-border bg-surface p-6 lg:col-span-5"
        >
          <h2
            id="details-heading"
            className="font-display text-xl font-semibold tracking-tight text-primary"
          >
            Project details
          </h2>
          <div className="flex flex-col gap-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Technologies
            </h3>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-control border border-border bg-elevated px-2.5 py-1 font-mono text-xs text-secondary"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Links
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Repository (opens in a new tab)"
                className="inline-flex items-center justify-center rounded-control border border-border bg-elevated px-3 py-2 text-sm font-medium text-primary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Repository
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live website (opens in a new tab)"
                  className="inline-flex items-center justify-center rounded-control border border-border bg-elevated px-3 py-2 text-sm font-medium text-primary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Live website
                </a>
              )}
            </div>
          </div>

          {project.context && (
            <div className="flex flex-col gap-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Context
              </h3>
              <p className="text-sm leading-relaxed text-secondary">
                {project.context}
              </p>
            </div>
          )}
        </aside>
      </div>
    </article>
  )
}

export default ProjectPage