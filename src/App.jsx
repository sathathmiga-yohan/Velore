import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import SiteFooter from './components/SiteFooter.jsx'
import { products } from './data/products.js'
import { checkoutPath, collectionsRoot, contactPath, homePath, journalPath, productPath, routeChange, storyPath } from './navigation.js'

const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const CollectionsPage = lazy(() => import('./pages/CollectionsPage.jsx'))
const ProductPage = lazy(() => import('./pages/ProductPage.jsx'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage.jsx'))
const StoryPage = lazy(() => import('./pages/StoryPage.jsx'))
const JournalPage = lazy(() => import('./pages/JournalPage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))

function readRoute() {
  return {
    pathname: location.pathname === homePath ? homePath : location.pathname.replace(/\/$/, '') || homePath,
    search: location.search,
    entry: history.state?.veloreEntry ?? 'initial',
  }
}

// Restore scrolling after the destination route is ready, including lazy routes.
function RouteEffects({ route, pageTitle, focusId, journalRoute }) {
  useLayoutEffect(() => {
    if (!journalRoute) document.title = pageTitle
    if (route.position != null) window.scrollTo({ top: route.position, behavior: 'instant' })
    if (route.position === 0 && focusId) document.getElementById(focusId)?.focus({ preventScroll: true })
  }, [route, pageTitle, focusId, journalRoute])
  return null
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const lenisRef = useRef(null)
  const [selectedWatch, setSelectedWatch] = useState(0)

  useLayoutEffect(() => {
    const positions = new Map()
    let current = readRoute()
    const previousRestoration = history.scrollRestoration
    history.scrollRestoration = 'manual'

    function update(event) {
      positions.set(current.entry, window.scrollY)
      const next = readRoute()
      const restore = event.type === 'popstate'
      const position = restore || current.pathname !== next.pathname
        ? (restore ? positions.get(next.entry) ?? 0 : 0)
        : null
      current = next
      setRoute({ ...next, position })
    }

    window.addEventListener(routeChange, update)
    window.addEventListener('popstate', update)
    return () => {
      window.removeEventListener(routeChange, update)
      window.removeEventListener('popstate', update)
      history.scrollRestoration = previousRestoration
    }
  }, [])

  const contactRoute = route.pathname === contactPath
  const journalRoute = route.pathname === journalPath || route.pathname.startsWith(`${journalPath}/`)
  const storyRoute = route.pathname === storyPath
  const checkoutRoute = route.pathname === checkoutPath
  const detailRoute = route.pathname.startsWith(`${collectionsRoot}/`)
  const product = detailRoute
    ? products.find(({ slug }) => route.pathname === productPath(slug))
    : undefined

  const pageTitle = contactRoute ? 'Contact — Veloré'
    : storyRoute ? 'Our Story — Veloré'
    : checkoutRoute ? 'Checkout — Veloré'
      : route.pathname === collectionsRoot ? 'Collections — Veloré'
        : detailRoute ? `${product?.name ?? 'Timepiece not found'} — Veloré`
          : 'VELORÉ — Timeless Elegance'
  const focusId = checkoutRoute ? 'checkout-heading' : detailRoute ? 'product-heading' : null


  let page
  if (contactRoute) {
    page = <ContactPage focusHeading={route.position === 0} />
  } else if (journalRoute) {
    const slug = route.pathname === journalPath ? null : route.pathname.slice(journalPath.length + 1)
    page = <JournalPage key={route.pathname} slug={slug} focusHeading={route.position === 0} />
  } else if (storyRoute) {
    page = <StoryPage focusHeading={route.position === 0} />
  } else if (checkoutRoute) {
    page = <CheckoutPage />
  } else if (route.pathname === collectionsRoot) {
    page = <CollectionsPage search={route.search} />
  } else if (detailRoute) {
    page = <ProductPage key={route.pathname} product={product} search={route.search} />
  } else {
    page = <HomePage selected={selectedWatch} onSelect={setSelectedWatch} lenisRef={lenisRef} />
  }

  return (
    <Suspense fallback={null}>
      {page}
      <RouteEffects route={route} pageTitle={pageTitle} focusId={focusId} journalRoute={journalRoute} />
      <SiteFooter key={`footer:${route.pathname}`} lenisRef={lenisRef} />
    </Suspense>
  )
}
