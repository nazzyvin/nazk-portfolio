import { Link, useParams } from 'react-router'
import { placeholderProjects } from '../data/placeholderProjects'

function ProjectPage() {
  const { slug } = useParams()
  const project = placeholderProjects.find((item) => item.slug === slug)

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
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          {project.summary}
        </p>
      </header>

      <div
        aria-hidden="true"
        className="aspect-[16/9] overflow-hidden rounded-card border border-border bg-elevated"
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <section
          aria-labelledby="overview-heading"
          className="flex flex-col gap-4 lg:col-span-7"
        >
          <h2
            id="overview-heading"
            className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
          >
            Overview
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-secondary">
            Project overview placeholder.
          </p>
        </section>

        <aside
          aria-labelledby="details-heading"
          className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6 lg:col-span-5"
        >
          <h2
            id="details-heading"
            className="font-display text-xl font-semibold tracking-tight text-primary"
          >
            Project details
          </h2>
          <p className="text-sm leading-relaxed text-secondary">
            Project details placeholder.
          </p>
        </aside>
      </div>
    </article>
  )
}

export default ProjectPage