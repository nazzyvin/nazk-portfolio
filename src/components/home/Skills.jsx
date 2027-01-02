import { skillGroups } from '../../data/skills'
import { useRef } from 'react'
import { useSectionScroll } from '../../hooks/useSectionScroll'
import { SiPython } from 'react-icons/si'
import { SiHtml5 } from 'react-icons/si'
import { SiCss } from 'react-icons/si'
import { SiJavascript } from 'react-icons/si'
import { SiGit } from 'react-icons/si'
import { SiGithub } from 'react-icons/si'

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
  return Icon ? <Icon aria-hidden="true" className="w-4 h-4 text-current" /> : null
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
      <div className="flex flex-col gap-6 md:flex-row md:gap-8">
        {skillGroups.map((group, groupIndex) => (
          <div
            key={group.title}
            className="w-full md:w-auto border-l-2 border-border border-t-0 border-b-0 py-3"
          >
            <span className="font-display text-xl font-semibold tracking-tight text-primary pr-4">
              {group.title}
            </span>
            <hr
              className="md:h-0.5 md:w-full md:mx-4 border-border"
            />
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, skillIndex) => (
                <span
                  key={skill}
                  className="flex items-center gap-1.5 text-secondary text-xs font-mono tracking-[0.18em]"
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