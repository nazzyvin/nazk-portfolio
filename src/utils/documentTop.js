export function getDocumentTop(element) {
  if (!element) return null

  let documentTop = 0
  let current = element
  while (current) {
    documentTop += current.offsetTop
    current = current.offsetParent
  }

  return documentTop
}
