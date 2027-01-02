export function isNavLinkActive(link, location, activeHomeSection = null) {
  if (location.pathname === '/') {
    if (activeHomeSection) {
      if (link.to === '/') return activeHomeSection === 'home'
      if (link.to === '/#skills') return activeHomeSection === 'skills'
      if (link.to === '/#contact') return activeHomeSection === 'contact'
      return false
    }

    const hashIndex = link.to.indexOf('#')
    if (hashIndex !== -1) {
      return location.hash === link.to.slice(hashIndex)
    }

    return link.to === '/' && !location.hash
  }

  const hashIndex = link.to.indexOf('#')
  if (hashIndex !== -1) return false

  return (
    location.pathname === link.to ||
    location.pathname.startsWith(`${link.to}/`)
  )
}
