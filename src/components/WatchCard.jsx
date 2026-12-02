import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { followRoute, productPath } from '../navigation.js'
import { gsap } from '../animations/gsap.js'
import '../styles/watch-card.css'

export default function WatchCard({ product, category, index, reducedMotion, returnCategory, eager = false }) {
  const card = useRef(null)
  const image = useRef(null)
  const preview = `${import.meta.env.BASE_URL}images/watches/previews/${product.id}.webp`

  useLayoutEffect(() => {
    if (reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.from(image.current, {
        opacity: 0,
        y: 14,
        duration: 0.55,
        delay: (index % 3) * 0.075,
        ease: 'power2.out',
        scrollTrigger: { trigger: card.current, start: 'top 98%', once: true },
      })
    }, card)

    return () => context.revert()
  }, [index, reducedMotion])

  return (
    <article className="watch-card" data-tone={category.tone} ref={card} aria-labelledby={`product-${product.id}`}>
      <div className="watch-card-photo" data-studio={product.studioImage || undefined}>
        <div className="watch-card-reveal" ref={image}>
          <img
            src={preview}
            srcSet={`${preview} 1x, ${product.image} 2x`}
            alt={product.alt}
            width={product.studioImage ? 1200 : 760}
            height={product.studioImage ? 800 : 1100}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      </div>
      <div className="watch-card-info">
        <p className="watch-card-category">{category.name}</p>
        <h2 id={`product-${product.id}`}>{product.name}</h2>
        <p className="watch-card-material">{product.material}</p>
        <a
          className="watch-card-action"
          href={productPath(product.slug, returnCategory)}
          aria-label={`View Timepiece: ${product.name}`}
          onClick={(event) => followRoute(event)}
        >
          View Timepiece <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
