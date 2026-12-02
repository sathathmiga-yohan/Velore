import { AnimatePresence, m } from 'framer-motion'
import SiteHeader from '../components/SiteHeader.jsx'
import WatchCard from '../components/WatchCard.jsx'
import { collections } from '../data/collections.js'
import { products } from '../data/products.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { collectionsPath, navigate } from '../navigation.js'
import '../styles/catalogue.css'

const categories = new Map(collections.map((collection) => [collection.id, collection]))
const filters = [{ id: '', name: 'All Watches' }, ...collections]

export default function CollectionsPage({ search }) {
  const requested = new URLSearchParams(search).get('category')
  const category = categories.has(requested) ? requested : ''
  const visible = category ? products.filter((product) => product.categoryId === category) : products
  const reducedMotion = useReducedMotion()
  return (
    <m.div
      className="catalogue-page"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.28, ease: 'easeOut' }}
    >
      <SiteHeader activePage="collections" />
      <main id="catalogue" className="catalogue-main">
        <m.div
          className="catalogue-intro"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="catalogue-eyebrow">The Art of Time</p>
          <h1>Explore our <em>collections.</em></h1>
        </m.div>

        <div className="catalogue-toolbar">
          <div className="catalogue-filters" role="group" aria-label="Filter watches by collection">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={category === filter.id}
                onClick={() => navigate(collectionsPath(filter.id))}
              >
                {filter.name}
              </button>
            ))}
          </div>
          <p className="catalogue-count" role="status">{visible.length} {visible.length === 1 ? 'watch' : 'watches'}</p>
        </div>

        <AnimatePresence initial={false} mode="wait">
          <m.div
            key={category}
            className="catalogue-grid"
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4, transition: { duration: 0.12 } }}
            transition={{ duration: reducedMotion ? 0 : 0.26, ease: 'easeOut' }}
          >
            {visible.map((product, index) => (
              <WatchCard
                key={product.id}
                product={product}
                category={categories.get(product.categoryId)}
                index={index}
                reducedMotion={reducedMotion}
                returnCategory={category}
                eager={index < 3}
              />
            ))}
          </m.div>
        </AnimatePresence>
      </main>
    </m.div>
  )
}
