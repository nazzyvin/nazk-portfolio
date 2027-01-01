export function isNavLinkActive(link, location) {
  const hashIndex = link.to.indexOf('#')

  if (hashIndex !== -1) {
    return (
      location.pathname === '/' && location.hash === link.to.slice(hashIndex)
    )
  }

  if (link.to === '/') {
    return location.pathname === '/' && !location.hash
  }

  return (
    location.pathname === link.to ||
    location.pathname.startsWith(`${link.to}/`)
  )
}
