import { preload } from 'react-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { collections } from '../data/collections.js'

export default function CollectionPicker({ selected, onSelect }) {
  function warm(index) {
    if (index !== selected) preload(collections[index].image, { as: 'image', fetchPriority: 'low' })
  }

  function adjacent(offset) {
    return (selected + offset + collections.length) % collections.length
  }

  function step(offset, moveFocus = false) {
    const next = adjacent(offset)
    onSelect(next)
    if (moveFocus) document.getElementById(`collection-${collections[next].id}`)?.focus()
  }

  return (
    <div id="collections" className="collection-picker" role="group" aria-label="Watch collections">
      <div className="collection-heading">
        <span>THE COLLECTIONS</span>
        <div className="collection-arrows">
          <button type="button" aria-label="Previous collection" onPointerEnter={() => warm(adjacent(-1))} onFocus={() => warm(adjacent(-1))} onClick={() => step(-1)}>
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next collection" onPointerEnter={() => warm(adjacent(1))} onFocus={() => warm(adjacent(1))} onClick={() => step(1)}>
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="collection-options" onKeyDown={(event) => {
        if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
        event.preventDefault()
        step(event.key === 'ArrowLeft' ? -1 : 1, true)
      }}>
        {collections.map((collection, index) => (
          <button
            id={`collection-${collection.id}`}
            key={collection.id}
            className="collection-option"
            type="button"
            aria-pressed={selected === index}
            onPointerEnter={() => warm(index)}
            onFocus={() => warm(index)}
            onClick={() => onSelect(index)}
          >
            <span className="collection-thumbnail"><img src={collection.thumbnail} alt="" width="175" height="144" /></span>
            <span>{collection.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
