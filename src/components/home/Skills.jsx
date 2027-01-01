import { skillGroups } from '../../data/skills'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

function Skills() {
  const sectionRef = useRef(null)
  const { hash, key } = useLocation()

  useEffect(() => {
    if (hash !== '#skills') return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const getTargetTop = () => {
      const section = sectionRef.current
      if (!section) return null

      const header = document.querySelector('header')
      const offset = (header?.getBoundingClientRect().height ?? 0) + 24

      let documentTop = 0
      let element = section
      while (element) {
        documentTop += element.offsetTop
        element = element.offsetParent
      }

      return documentTop - offset
    }

    const scrollToSkills = () => {
      const target = getTargetTop()
      if (target === null) return

      window.scrollTo({
        top: target,
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }

    const frame = requestAnimationFrame(scrollToSkills)
    const settleTimer = window.setTimeout(() => {
      const target = getTargetTop()
      if (target !== null && Math.abs(window.scrollY - target) <= 100) {
        scrollToSkills()
      }
    }, 900)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(settleTimer)
    }
  }, [hash, key])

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