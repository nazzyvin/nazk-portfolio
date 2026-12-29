import ProjectCard from '../components/work/ProjectCard'
import { placeholderProjects } from '../data/placeholderProjects'
import { useSearchParams } from 'react-router'

function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const requestedCategory = searchParams.get('category')
  const categories = [
    ...new Set(placeholderProjects.map((project) => project.category)),
  ]
  const activeCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : 'All'
    const filteredProjects =
      activeCategory === 'All'
        ? placeholderProjects
        : placeholderProjects.filter(
            (project) => project.category === activeCategory,
          )

  return (
    <section
      aria-labelledby="work-heading"
      className="flex flex-col gap-10"
    >
      <div className="flex flex-col gap-4">
        <h1
          id="work-heading"
          className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl"
        >
          Work
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          Work page introduction placeholder.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {['All', ...categories].map((category) => {
            const isActive = activeCategory === category

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setSearchParams(category === 'All' ? {} : { category })
                }
                className={`rounded-control border px-4 py-2 text-sm font-medium ${
                  isActive
                    ? 'border-accent bg-accent text-background'
                    : 'border-border bg-surface text-secondary hover:border-accent hover:text-accent'
                }`}
              >
                { category }
              </button>
            )
          })}
        </div>

        <p
          aria-live="polite"
          className="font-mono text-xs uppercase tracking-[0.18em] text-muted"
        >
          Showing {filteredProjects.length} of {placeholderProjects.length} projects
        </p>
      </div>

      {/* Project cards grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </section>
  )
}

export default WorkPage