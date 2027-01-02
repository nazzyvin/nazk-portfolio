import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router'

export function useHomeNavigation(onNavigate) {
  const location = useLocation()
  const navigate = useNavigate()

  return useCallback(
    (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      event.preventDefault()
      onNavigate?.()

      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (location.pathname === '/') {
        if (location.hash) {
          navigate('/', { preventScrollReset: true })
        }

        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? 'instant' : 'smooth',
        })
        return
      }

      navigate('/')
      window.scrollTo({ top: 0, behavior: 'instant' })
    },
    [location.pathname, location.hash, navigate, onNavigate],
  )
}
