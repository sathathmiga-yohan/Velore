import { useLayoutEffect, useRef } from 'react'
import { AnimatePresence, m, useIsPresent } from 'framer-motion'
import { ArrowUpRight, Minus, Plus, X } from 'lucide-react'
import { collections } from '../data/collections.js'
import useShoppingBag from '../hooks/useShoppingBag.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { checkoutPath, collectionsPath, navigate } from '../navigation.js'
import { formatUsd } from '../money.js'
import '../styles/shopping-bag.css'

const categoryNames = new Map(collections.map(({ id, name }) => [id, name]))
const easing = [0.22, 1, 0.36, 1]

function BagLine({ line, reducedMotion, onChange }) {
  const { product, quantity, unitCents, totalCents } = line
  const present = useIsPresent()
  return (
    <m.li
      className="bag-line"
      inert={!present}
      initial={reducedMotion ? false : { opacity: 0, y: 7 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -5 }}
      transition={{ duration: reducedMotion ? 0 : 0.2, ease: easing }}
    >
      <img className="bag-line-photo" src={product.image} alt="" width="76" height="83" />
      <div className="bag-line-info">
        <p className="bag-kicker">{categoryNames.get(product.categoryId)}</p>
        <h3>{product.name}</h3>
        <p className="bag-line-price">{formatUsd(unitCents)} <span>each</span></p>
        <div className="bag-line-actions">
          <div className="bag-quantity" role="group" aria-label={`Quantity for ${product.name}`}>
            <button type="button" aria-label={`Decrease quantity of ${product.name}`} onClick={() => onChange(line, -1)}>
              <Minus size={14} aria-hidden="true" />
            </button>
            <span className="bag-quantity-value" aria-live="polite">
              <m.span key={quantity} initial={reducedMotion ? false : { opacity: 0.45 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 0.16 }}>{quantity}</m.span>
            </span>
            <button type="button" aria-label={`Increase quantity of ${product.name}`} onClick={() => onChange(line, 1)}>
              <Plus size={14} aria-hidden="true" />
            </button>
          </div>
          <button type="button" className="bag-remove" aria-label={`Remove ${product.name}`} onClick={() => onChange(line, null)}>Remove</button>
        </div>
      </div>
      <p className="bag-line-total" aria-label={`Item total ${formatUsd(totalCents)}`}>{formatUsd(totalCents)}</p>
    </m.li>
  )
}

export default function ShoppingBagDrawer() {
  const { lines, count, subtotalCents, drawer, updateQuantity, closeBag, finishClose } = useShoppingBag()
  const reducedMotion = useReducedMotion()
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const pendingRoute = useRef(null)

  useLayoutEffect(() => {
    if (drawer !== 'open' || dialog.current.open) return
    dialog.current.showModal()
    closeButton.current?.focus({ preventScroll: true })
  }, [drawer])

  function closeAfterExit() {
    if (drawer !== 'closing') return
    dialog.current.close()
    finishClose()
    const target = pendingRoute.current
    pendingRoute.current = null
    if (target) navigate(target)
  }

  function leaveFor(target) {
    pendingRoute.current = target
    closeBag()
  }

  function changeLine(line, change) {
    if (change === null || (change === -1 && line.quantity === 1)) {
      closeButton.current?.focus({ preventScroll: true })
    }
    updateQuantity(line.product.id, change)
  }

  function keepFocusInside(event) {
    if (event.key !== 'Tab') return
    const controls = Array.from(event.currentTarget.querySelectorAll('button:not(:disabled), a[href]'))
      .filter(control => !control.closest('[inert]'))
    const first = controls[0]
    const last = controls.at(-1)
    const boundary = event.shiftKey ? first : last
    if (document.activeElement !== boundary) return
    event.preventDefault()
    const target = event.shiftKey ? last : first
    target?.focus()
  }

  return (
    <dialog
      id="shopping-bag"
      className="bag-dialog"
      ref={dialog}
      aria-labelledby="shopping-bag-title"
      data-lenis-prevent
      onKeyDown={keepFocusInside}
      onCancel={(event) => {
        event.preventDefault()
        closeBag()
      }}
    >
      <AnimatePresence onExitComplete={closeAfterExit}>
        {drawer === 'open' && (
          <m.div className="bag-layer" key="bag">
            <m.div
              className="bag-scrim"
              aria-hidden="true"
              onClick={closeBag}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }}
            />
            <m.div
              className="bag-panel"
              initial={reducedMotion ? { opacity: 0 } : { x: '100%' }}
              animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: reducedMotion ? 0 : 0.33, ease: easing }}
            >
              <header className="bag-header">
                <div>
                  <h2 id="shopping-bag-title">Shopping Bag</h2>
                  <p className="bag-count" aria-live="polite">{count} {count === 1 ? 'item' : 'items'}</p>
                </div>
                <button type="button" className="bag-close" ref={closeButton} aria-label="Close shopping bag" onClick={closeBag}>
                  <X size={22} aria-hidden="true" />
                </button>
              </header>
              <div className="bag-content">
                <ul className="bag-lines">
                  <AnimatePresence>
                    {lines.map(line => <BagLine key={line.product.id} line={line} reducedMotion={reducedMotion} onChange={changeLine} />)}
                  </AnimatePresence>
                </ul>
                {lines.length === 0 && (
                  <div className="bag-empty">
                    <h3>Your bag is empty.</h3>
                    <p>Discover your next timeless companion.</p>
                    <a className="bag-primary" href={collectionsPath()} onClick={(event) => {
                      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                      event.preventDefault()
                      leaveFor(collectionsPath())
                    }}>
                      Explore Collection <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
              {lines.length > 0 && (
                <footer className="bag-footer">
                  <p className="bag-subtotal" aria-live="polite"><span>Subtotal</span><strong>{formatUsd(subtotalCents)}</strong></p>
                  <p className="bag-price-note">Fictional demo pricing</p>
                  <button className="bag-primary" type="button" onClick={() => leaveFor(checkoutPath)}>
                    Proceed to Checkout <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </footer>
              )}
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </dialog>
  )
}
