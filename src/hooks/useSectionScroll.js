import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getDocumentTop } from '../utils/documentTop'

export function useSectionScroll(ref, hash) {
  const { hash: currentHash, key } = useLocation()

  useEffect(() => {
    if (currentHash !== hash) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let settleTimer = null
    let armTimer = null
    let correctionArmed = false

    const getTargetTop = () => {
      const section = ref.current
      if (!section) return null

      const header = document.querySelector('header')
      const offset = (header?.getBoundingClientRect().height ?? 0) + 24

      const documentTop = getDocumentTop(section)
      if (documentTop === null) return null

      return documentTop - offset
    }

    const scrollToSection = () => {
      const target = getTargetTop()
      if (target === null) return

      window.scrollTo({
        top: target,
        behavior: reduceMotion ? 'instant' : 'smooth',
      })
    }

    function cancelPendingCorrection() {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer)
        settleTimer = null
      }
      if (armTimer !== null) {
        window.clearTimeout(armTimer)
        armTimer = null
      }
      removeInteractionListeners()
    }

    function handleUserScroll() {
      if (correctionArmed) cancelPendingCorrection()
    }

    function addInteractionListeners() {
      window.addEventListener('wheel', cancelPendingCorrection, {
        passive: true,
      })
      window.addEventListener('touchstart', cancelPendingCorrection, {
        passive: true,
      })
      window.addEventListener('keydown', cancelPendingCorrection)
      window.addEventListener('pointerdown', cancelPendingCorrection)
      window.addEventListener('scroll', handleUserScroll, { passive: true })
    }

    function removeInteractionListeners() {
      window.removeEventListener('wheel', cancelPendingCorrection)
      window.removeEventListener('touchstart', cancelPendingCorrection)
      window.removeEventListener('keydown', cancelPendingCorrection)
      window.removeEventListener('pointerdown', cancelPendingCorrection)
      window.removeEventListener('scroll', handleUserScroll)
    }

    const frame = requestAnimationFrame(() => {
      scrollToSection()
      addInteractionListeners()

      armTimer = window.setTimeout(() => {
        correctionArmed = true
      }, 1200)

      settleTimer = window.setTimeout(() => {
        const target = getTargetTop()
        if (target !== null && Math.abs(window.scrollY - target) <= 100) {
          window.scrollTo({ top: target, behavior: 'instant' })
        }
        cancelPendingCorrection()
      }, 1300)
    })

    return () => {
      cancelAnimationFrame(frame)
      cancelPendingCorrection()
    }
  }, [ref, hash, currentHash, key])
}
