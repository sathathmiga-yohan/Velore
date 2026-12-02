import { useRef } from 'react'
import { collections } from '../data/collections.js'
import useCollectionMotion from '../hooks/useCollectionMotion.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import CollectionTimepiece from './CollectionTimepiece.jsx'
import '../styles/collection.css'

const number = (index) => String(index + 1).padStart(2, '0')

export default function CollectionShowcase({ lenisRef }) {
  const section = useRef(null)
  const stage = useRef(null)
  const track = useRef(null)
  const reducedMotion = useReducedMotion()
  const { active, goTo } = useCollectionMotion(section, stage, track, collections.length, lenisRef)

  return (
    <section id="discover-the-collection" className="collection-showcase" aria-label="Discover the Collection" ref={section}>
      <div className="showcase-stage" ref={stage} data-tone={collections[active].tone}>
        <div className="showcase-progress" role="group" aria-label="Choose a collection to scroll to">
          {collections.map((collection, index) => (
            <button
              type="button"
              key={collection.id}
              aria-label={`Show ${collection.name}, ${number(index)} of ${number(collections.length - 1)}`}
              aria-current={active === index ? 'true' : undefined}
              onClick={() => goTo(index)}
            >
              {number(index)}
            </button>
          ))}
        </div>
        <div className="showcase-window">
          <div className="showcase-track" ref={track}>
            {collections.map((collection, index) => (
              <CollectionTimepiece
                key={collection.id}
                collection={collection}
                number={number(index)}
                total={number(collections.length - 1)}
                active={active === index}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
