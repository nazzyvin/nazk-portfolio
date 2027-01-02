import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'

const SECTION_ORDER = ['skills', 'contact']

export function useSectionInView(sectionIds) {
  const [visibleSections, setVisibleSections] = useState(new Set())
  const observers = useRef(null)
  const visibleSectionsRef = useRef(visibleSections)

  useEffect(() => {
    visibleSectionsRef.current = visibleSections
  }, [visibleSections])

  useEffect(() => {
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0

    if (observers.current) {
      observers.current.disconnect()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const nextVisible = new Set(visibleSectionsRef.current)

        entries.forEach((entry) => {
          const id = entry.target.id
          if (!id) return

          if (entry.isIntersecting) {
            nextVisible.add(id)
          } else {
            nextVisible.delete(id)
          }
        })

        setVisibleSections(nextVisible)
      },
      {
        rootMargin: `-${headerHeight + 8}px 0px 0px 0px`,
        threshold: 0,
      }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
      }
    })

    observers.current = observer

    return () => {
      observer.disconnect()
      observers.current = null
    }
  }, [sectionIds])

  return { visibleSections }
}

export function useHomeActiveSection() {
  const location = useLocation()
  const { visibleSections } = useSectionInView(SECTION_ORDER)

  if (location.pathname !== '/') {
    return null
  }

  const viewportHeight = window.innerHeight

  // Determine which section should be active based on heading visibility
  // A section is active when its heading is within the viewport (below header)
  let activeSection = 'home'

  for (const sectionId of SECTION_ORDER) {
    if (!visibleSections.has(sectionId)) continue

    const heading = document.getElementById(`${sectionId}-heading`)
    if (!heading) continue

    const headingRect = heading.getBoundingClientRect()
    const headingTop = headingRect.top

    // Heading is visible if it's below the viewport top (accounting for header)
    // and not too far below the bottom of the viewport
    if (headingTop > -20 && headingTop < viewportHeight) {
      activeSection = sectionId
      break
    }
  }

  return activeSection
}