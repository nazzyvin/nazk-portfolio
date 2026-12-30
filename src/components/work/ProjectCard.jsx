import { Link } from 'react-router'

function ProjectCard({ slug, category, title, summary }) {
  return (
    <Link
      to={`/work/${slug}`}
      className="group flex flex-col overflow-hidden rounded-card border border-border bg-surface hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div
        aria-hidden="true"
        className="aspect-[16/10] border-b border-border bg-elevated transition-[transform,background-color,border-color] duration-200 ease-out group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
      />
      <article className="flex flex-col gap-3 p-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          {category}
        </p>
        <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-secondary">{summary}</p>
      </article>
    </Link>
  )
}

export default ProjectCard