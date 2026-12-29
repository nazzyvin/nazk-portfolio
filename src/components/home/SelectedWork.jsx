import { Link } from 'react-router'
import ProjectCard from '../work/ProjectCard'

const placeholderProjects = [
  {
    slug: 'project-one',
    category: 'Project category placeholder',
    title: 'Project title placeholder 01',
    summary: 'Short project description placeholder.',
  },
  {
    slug: 'project-two',
    category: 'Project category placeholder',
    title: 'Project title placeholder 02',
    summary: 'Short project description placeholder.',
  }
]

function SelectedWork() {
  return (
    <section
      aria-labelledby="selected-work-heading"
      className="flex flex-col gap-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2
          id="selected-work-heading"
          className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
        >
          Selected Work
        </h2>
        <Link
          to="/work"
          className="font-mono text-xs uppercase tracking-[0.18em] text-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          View all work
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {placeholderProjects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </section>
  )
}

export default SelectedWork