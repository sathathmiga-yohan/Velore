import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { collectionsPath, followRoute } from '../navigation.js'

export default function CollectionTimepiece({ collection, number, total, active, reducedMotion }) {
  const imageArea = useRef(null)

  function move(event) {
    if (reducedMotion || event.pointerType !== 'mouse' || !imageArea.current.closest('[data-pinned]')) return
    const area = imageArea.current
    const { left, top, width, height } = area.getBoundingClientRect()
    const x = (event.clientX - left) / width - 0.5
    const y = (event.clientY - top) / height - 0.5
    area.style.setProperty('--pointer-x', x)
    area.style.setProperty('--pointer-y', y)
  }

  function reset() {
    imageArea.current.style.removeProperty('--pointer-x')
    imageArea.current.style.removeProperty('--pointer-y')
  }

  return (
    <article className="timepiece" data-tone={collection.tone} data-current={active} aria-labelledby={`timepiece-${collection.id}`}>
      <span className="timepiece-backdrop-name" aria-hidden="true">{collection.name}</span>
      <div className="timepiece-copy">
        <span className="timepiece-index" aria-hidden="true">{number}<span>/ {total}</span></span>
        <h2 className="timepiece-title" id={`timepiece-${collection.id}`}>{collection.name}</h2>
        <p>{collection.description}</p>
        <p className="timepiece-material">{collection.material}</p>
        <a className="timepiece-action" href={collectionsPath(collection.id)} onClick={(event) => followRoute(event)} aria-label={`View Timepiece: ${collection.name} collection`}>
          View Timepiece <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <figure className="timepiece-figure" ref={imageArea} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
        <div className="timepiece-light" aria-hidden="true" />
        <div className="timepiece-image-reveal">
          <img src={collection.image} alt={collection.alt} width="760" height="1100" loading="lazy" fetchPriority="low" decoding="async" />
        </div>
      </figure>
    </article>
  )
}
