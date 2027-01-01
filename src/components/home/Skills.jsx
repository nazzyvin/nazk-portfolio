import { skillGroups } from '../../data/skills'
import { useRef } from 'react'
import { useSectionScroll } from '../../hooks/useSectionScroll'

function Skills() {
  const sectionRef = useRef(null)
  useSectionScroll(sectionRef, '#skills')

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="flex flex-col gap-8 scroll-mt-24"
    >
      <h2
        id="skills-heading"
        className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
      >
        Technical Skills
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, index) => (
          <article
            key={group.title}
            className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6"
          >
            <p className="font-mono text-xs tracking-[0.18em] text-accent">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-control border border-border bg-elevated px-2.5 py-1 font-mono text-xs text-secondary"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills