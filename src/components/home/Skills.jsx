import { skillGroups } from '../../data/skills'
import { useRef } from 'react'
import { useSectionScroll } from '../../hooks/useSectionScroll'
import { SiPython, SiHtml5, SiCss, SiJavascript, SiGit, SiGithub } from 'react-icons/si'

function getIcon(name) {
  const map = {
    Python: SiPython,
    HTML: SiHtml5,
    CSS: SiCss,
    JavaScript: SiJavascript,
    Git: SiGit,
    GitHub: SiGithub,
  }
  const Icon = map[name]
  return Icon ? <Icon aria-hidden="true" className="w-4.5 h-4.5" /> : null
}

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
      <div className="flex flex-col gap-4">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="flex items-center justify-between gap-4 border-l-2 border-border pl-4"
          >
            <span className="font-display text-base font-semibold text-primary min-w-[120px]">
              {group.title}
            </span>
            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="flex items-center gap-1.5 text-sm text-secondary"
                >
                  {getIcon(skill)}
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills