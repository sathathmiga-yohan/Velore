import { useLayoutEffect, useRef } from 'react'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { gsap } from '../animations/gsap.js'
import SiteHeader from '../components/SiteHeader.jsx'
import WatchCard from '../components/WatchCard.jsx'
import ProductGallery from '../components/ProductGallery.jsx'
import { collections } from '../data/collections.js'
import { products } from '../data/products.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import useShoppingBag from '../hooks/useShoppingBag.js'
import { collectionsPath, followRoute } from '../navigation.js'
import '../styles/product.css'

const demoPrice = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'code',
  maximumFractionDigits: 0,
})

function SpecificationList({ entries, className }) {
  return (
    <dl className={className}>
      {entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}

export default function ProductPage({ product, search }) {
  const page = useRef(null)
  const specifications = useRef(null)
  const reducedMotion = useReducedMotion()
  const { addItem } = useShoppingBag()
  const requestedCategory = new URLSearchParams(search).get('category')
  const returnCategory = collections.some(({ id }) => id === requestedCategory) ? requestedCategory : ''
  const backHref = collectionsPath(returnCategory)

  useLayoutEffect(() => {
    if (!product || reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.product-photo-reveal', { opacity: 0, y: 16, duration: 0.72 }, 0)
        .from('.product-intro > *', { opacity: 0, y: 12, duration: 0.57, stagger: 0.055 }, 0.08)

      const section = specifications.current
      if (section) {
        gsap.from(section.querySelectorAll('.product-specifications-list > div'), {
          opacity: 0,
          y: 10,
          duration: 0.5,
          stagger: 0.075,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 88%', once: true },
        })
      }
    }, page)

    return () => context.revert()
  }, [product, reducedMotion])

  if (!product) {
    return (
      <div className="catalogue-page product-page">
        <SiteHeader activePage="collections" collectionHref={backHref} />
        <main className="catalogue-main product-not-found">
          <p className="catalogue-eyebrow">The Veloré Collection</p>
          <h1 id="product-heading" tabIndex={-1}>Timepiece not found.</h1>
          <p>This timepiece isn’t in the Veloré catalogue.</p>
          <a className="product-back" href={backHref} onClick={(event) => followRoute(event)}>
            <ArrowLeft size={17} aria-hidden="true" /> Back to Collections
          </a>
        </main>
      </div>
    )
  }

  const category = collections.find(({ id }) => id === product.categoryId)
  const entries = Object.entries(product.demo?.specifications ?? {})
  const related = products.filter(({ id, categoryId }) => categoryId === product.categoryId && id !== product.id).slice(0, 3)

  return (
    <div className="catalogue-page product-page" ref={page}>
      <SiteHeader activePage="collections" collectionHref={backHref} />
      <main className="catalogue-main product-main">
        <div className="product-layout">
          <ProductGallery product={product} reducedMotion={reducedMotion} />
          <div className="product-intro">
            <p className="catalogue-eyebrow">{category.name}</p>
            <h1 id="product-heading" tabIndex={-1}>{product.name}</h1>
            {product.demo && (
              <p className="product-price"><span>{demoPrice.format(product.demo.priceUsd)}</span> <span>Fictional demo price</span></p>
            )}
            <p className="product-description">{product.description}</p>
            {entries.length > 0 && (
              <div className="product-key-specifications">
                <p>Key specifications · Demo</p>
                <SpecificationList className="product-key-list" entries={entries.slice(0, 3)} />
              </div>
            )}
            <div className="product-actions">
              <button type="button" className="product-bag" aria-haspopup="dialog" aria-controls="shopping-bag" onClick={(event) => addItem(product.id, event.currentTarget)}>
                <ShoppingBag size={18} aria-hidden="true" /> Add to Bag
              </button>
            </div>
            <a className="product-back" href={backHref} onClick={(event) => followRoute(event)}>
              <ArrowLeft size={17} aria-hidden="true" /> Back to Collections
            </a>
          </div>
        </div>

        {entries.length > 0 && (
          <section className="product-specifications" aria-labelledby="product-specifications-title" ref={specifications}>
            <div>
              <p className="catalogue-eyebrow">Demo specifications</p>
              <h2 id="product-specifications-title">Technical details</h2>
            </div>
            <SpecificationList className="product-specifications-list" entries={entries} />
          </section>
        )}

        {related.length > 0 && (
          <section className="product-related" aria-labelledby="product-related-title">
            <h2 id="product-related-title">More from {category.name}</h2>
            <div className="catalogue-grid">
              {related.map((watch, index) => (
                <WatchCard key={watch.id} product={watch} category={category} index={index} reducedMotion={reducedMotion} returnCategory={returnCategory} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
