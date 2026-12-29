import ProjectCard from '../components/work/ProjectCard'
import { placeholderProjects } from '../data/placeholderProjects'

function WorkPage() {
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

      {/* Project cards grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {placeholderProjects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </section>
  )
}

export default WorkPage