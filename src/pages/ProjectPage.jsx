import { useParams } from 'react-router'

function ProjectPage() {
  const { slug } = useParams()

  return (
    <section>
      <h1 className="font-display text-3xl font-semibold">Project</h1>
      <p className="mt-2 font-mono text-sm text-muted">Project slug: {slug}</p>
    </section>
  )
}

export default ProjectPage