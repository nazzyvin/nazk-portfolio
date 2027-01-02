import { Link } from 'react-router'

function ProjectCard({ slug, image, category, title, summary, technologies = [], imageCrop = 'center' }) {
  return (
    <Link
      to={`/work/${slug}`}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:hover:cursor-pointer"
    >
      {/* Browser-style top bar */}
      <div className="absolute top-0 left-2 sm:left-4 z-10 flex gap-1.5 sm:gap-2" aria-hidden="true">
        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[rgba(220,38,38,0.9)]"></div>
        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[rgba(220,165,41,0.9)]"></div>
        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[rgba(40,167,69,0.9)]"></div>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-elevated">
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            style={{ objectPosition: imageCrop }}
            className="h-full w-full object-cover transition-transform duration-200 ease-out motion-safe:group-hover:scale-104 motion-safe:transition-transform motion-reduce:transition-none motion-reduce:transform-none"
          />
        ) : null}

        {/* Tags container - visible by default, slides up on hover/focus for hover-capable devices */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full motion-safe:group-hover:translate-y-0 transition-transform duration-200 motion-safe:transition-transform motion-reduce:transition-none">
          <ul className="flex flex-wrap gap-1.5 px-3 py-2 bg-black/70 backdrop-blur">
            {technologies.map((tech) => (
              <li
                key={tech}
                className="text-xs rounded px-1.5 py-0.5 bg-black/30 text-secondary hover:bg-black/50"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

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