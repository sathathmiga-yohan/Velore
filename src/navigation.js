let nextEntry = 0
export const routeChange = 'velore:navigate'
export const checkoutPath = '/checkout'
export const storyPath = '/our-story'
export const journalPath = '/journal'
export const contactPath = '/contact'

export function articlePath(slug) {
  return `${journalPath}/${encodeURIComponent(slug)}`
}

export function collectionsPath(category) {
  return category ? `/collections?category=${encodeURIComponent(category)}` : '/collections'
}

export function productPath(slug, category) {
  const path = `/collections/${encodeURIComponent(slug)}`
  return category ? `${path}?category=${encodeURIComponent(category)}` : path
}

export function navigate(href) {
  if (href === location.pathname + location.search + location.hash) return
  history.pushState({ veloreEntry: `${Date.now()}-${++nextEntry}` }, '', href)
  window.dispatchEvent(new Event(routeChange))
}

export function followRoute(event, onCurrent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return

  event.preventDefault()
  const href = event.currentTarget.getAttribute('href')
  if (href === location.pathname + location.search + location.hash) {
    onCurrent?.()
  } else {
    navigate(href)
  }
}
