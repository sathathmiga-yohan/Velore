import { useEffect, useRef, useState } from 'react'
import { products } from '../data/products.js'
import { ShoppingBagContext } from '../hooks/useShoppingBag.js'

const storageKey = 'velore-shopping-bag'
const inventory = new Map(products
  .filter(({ demo }) => Number.isFinite(demo?.priceUsd) && demo.priceUsd > 0)
  .map(product => [product.id, { product, unitCents: Math.round(product.demo.priceUsd * 100) }]))

// Keep the largest possible subtotal within the exact integer range.
const maxQuantity = Math.floor(Number.MAX_SAFE_INTEGER / (
  inventory.size * Math.max(...Array.from(inventory.values(), ({ unitCents }) => unitCents))
))

function readBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (!Array.isArray(saved)) return new Map()

    const quantities = new Map()
    for (const line of saved) {
      if (!inventory.has(line?.id) || !Number.isSafeInteger(line.quantity) || line.quantity < 1) continue
      const total = (quantities.get(line.id) ?? 0) + Math.min(maxQuantity, line.quantity)
      quantities.set(line.id, Math.min(maxQuantity, total))
    }
    return quantities
  } catch {
    return new Map()
  }
}

export default function ShoppingBagProvider({ children }) {
  const [quantities, setQuantities] = useState(readBag)
  const [drawer, setDrawer] = useState('closed')
  const opener = useRef(null)

  useEffect(() => {
    try {
      const saved = Array.from(quantities, ([id, quantity]) => ({ id, quantity }))
      localStorage.setItem(storageKey, JSON.stringify(saved))
    } catch {
      // The bag still works in memory when storage is unavailable.
    }
  }, [quantities])

  function updateQuantity(id, change) {
    if (!inventory.has(id)) return
    setQuantities(current => {
      const previous = current.get(id) ?? 0
      const quantity = change === null ? 0 : Math.max(0, Math.min(maxQuantity, previous + change))
      if (quantity === previous) return current

      const next = new Map(current)
      if (quantity) next.set(id, quantity)
      else next.delete(id)
      return next
    })
  }

  function openBag(trigger) {
    opener.current = trigger ?? document.activeElement
    setDrawer('open')
  }

  function addItem(id, trigger) {
    if (!inventory.has(id)) return
    updateQuantity(id, 1)
    openBag(trigger)
  }

  function finishClose() {
    setDrawer(current => current === 'closing' ? 'closed' : current)
    if (opener.current?.isConnected) opener.current.focus({ preventScroll: true })
    opener.current = null
  }

  const lines = Array.from(quantities, ([id, quantity]) => {
    const { product, unitCents } = inventory.get(id)
    return { product, quantity, unitCents, totalCents: unitCents * quantity }
  })
  const count = lines.reduce((sum, { quantity }) => sum + quantity, 0)
  const subtotalCents = lines.reduce((sum, { totalCents }) => sum + totalCents, 0)

  return (
    <ShoppingBagContext.Provider value={{
      lines,
      count,
      subtotalCents,
      drawer,
      addItem,
      updateQuantity,
      clearBag: () => setQuantities(new Map()),
      openBag,
      closeBag: () => setDrawer(current => current === 'open' ? 'closing' : current),
      finishClose,
    }}>
      {children}
    </ShoppingBagContext.Provider>
  )
}
