import { useLayoutEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { ArrowUpRight, Check, ShoppingBag } from 'lucide-react'
import SiteHeader from '../components/SiteHeader.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import useShoppingBag from '../hooks/useShoppingBag.js'
import { collectionsPath, followRoute } from '../navigation.js'
import '../styles/checkout.css'

const contactFields = [
  { name: 'firstName', label: 'First name' },
  { name: 'lastName', label: 'Last name' },
  { name: 'email', label: 'Email address', type: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel' },
]
const addressFields = [
  { name: 'street', label: 'Street address', wide: true },
  { name: 'city', label: 'City' },
  { name: 'region', label: 'State or region' },
  { name: 'postalCode', label: 'Postal code' },
  { name: 'country', label: 'Country' },
]
const fields = [...contactFields, ...addressFields]
const blank = Object.fromEntries(fields.map(({ name }) => [name, '']))
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const easing = [0.22, 1, 0.36, 1]

function validate(field, value) {
  const trimmed = value.trim()
  if (!trimmed) return `Enter your ${field.label.toLowerCase()}.`
  if (field.name === 'email' && !emailPattern.test(trimmed)) return 'Enter a valid email address.'
  return ''
}

function animation(reducedMotion, delay = 0) {
  return {
    initial: reducedMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : delay, ease: easing },
  }
}

function CollectionLink({ children }) {
  return (
    <a className="checkout-primary" href={collectionsPath()} onClick={(event) => followRoute(event)}>
      {children} <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  )
}

function FieldGroup({ title, fields, values, errors, onChange }) {
  return (
    <fieldset className="checkout-fieldset">
      <legend>{title}</legend>
      <div className="checkout-fields">
        {fields.map(field => {
          const id = `checkout-${field.name}`
          const error = errors[field.name]
          return (
            <div className={field.wide ? 'checkout-field checkout-field-wide' : 'checkout-field'} key={id}>
              <label htmlFor={id}>{field.label}</label>
              <input
                id={id}
                name={field.name}
                type={field.type ?? 'text'}
                value={values[field.name]}
                onChange={(event) => onChange(field, event.target.value)}
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
              />
              {error && <p className="checkout-error" id={`${id}-error`}>{error}</p>}
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function CheckoutPage() {
  const { lines, subtotalCents, openBag, clearBag } = useShoppingBag()
  const reducedMotion = useReducedMotion()
  const [values, setValues] = useState(blank)
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)
  const submitted = useRef(false)
  const form = useRef(null)
  const confirmation = useRef(null)

  useLayoutEffect(() => {
    if (!order) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    confirmation.current?.focus({ preventScroll: true })
  }, [order])

  function changeField(field, value) {
    setValues(current => ({ ...current, [field.name]: value }))
    setErrors(current => current[field.name]
      ? { ...current, [field.name]: validate(field, value) }
      : current)
  }

  function placeOrder(event) {
    event.preventDefault()
    if (submitted.current || !lines.length) return

    const invalid = Object.fromEntries(fields.map(field => [field.name, validate(field, values[field.name])])
      .filter(([, message]) => message))
    setErrors(invalid)
    const firstInvalid = Object.keys(invalid)[0]
    if (firstInvalid) {
      form.current.elements.namedItem(firstInvalid)?.focus()
      return
    }

    const token = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0').toUpperCase()
    submitted.current = true
    setOrder({ reference: `VLR-DEMO-${token}`, lines, subtotalCents })
    setValues(blank)
    clearBag()
  }

  return (
    <div className="catalogue-page checkout-page">
      <SiteHeader activePage="checkout" />
      <main className="catalogue-main checkout-main">
        {order ? (
          <div className="checkout-confirmation">
            <m.div {...animation(reducedMotion)}>
              <Check size={28} aria-hidden="true" className="checkout-confirmation-icon" />
              <p className="catalogue-eyebrow">Demo order complete</p>
              <h1 id="checkout-heading" tabIndex={-1} ref={confirmation}>Thank you.</h1>
              <p className="checkout-reference">Order reference <strong>{order.reference}</strong></p>
              <p className="checkout-muted">This was a demonstration. No payment was collected and no items will ship.</p>
              <CollectionLink>Continue Shopping</CollectionLink>
            </m.div>
            <m.div {...animation(reducedMotion, 0.11)}>
              <OrderSummary lines={order.lines} subtotalCents={order.subtotalCents} />
            </m.div>
          </div>
        ) : !lines.length ? (
          <m.div className="checkout-empty" {...animation(reducedMotion)}>
            <ShoppingBag size={30} aria-hidden="true" />
            <h1 id="checkout-heading" tabIndex={-1}>Your bag is empty.</h1>
            <p className="checkout-muted">Explore the collection to find your next timepiece.</p>
            <CollectionLink>Explore Collection</CollectionLink>
          </m.div>
        ) : (
          <>
            <m.div className="checkout-intro" {...animation(reducedMotion)}>
              <p className="catalogue-eyebrow">Demo checkout</p>
              <h1 id="checkout-heading" tabIndex={-1}>Checkout</h1>
              <p className="checkout-muted">Use sample customer information. The form stays in this page and orders are for demonstration only.</p>
            </m.div>
            <div className="checkout-layout">
              <m.form
                className="checkout-form"
                ref={form}
                noValidate
                autoComplete="off"
                onSubmit={placeOrder}
                {...animation(reducedMotion, 0.06)}
              >
                <FieldGroup title="Customer information" fields={contactFields} values={values} errors={errors} onChange={changeField} />
                <FieldGroup title="Address" fields={addressFields} values={values} errors={errors} onChange={changeField} />
                <fieldset className="checkout-fieldset checkout-payment">
                  <legend>Payment</legend>
                  <label>
                    <input type="radio" name="payment" value="demo" defaultChecked />
                    Demo Payment
                  </label>
                  <p className="checkout-muted">No payment details are needed.</p>
                </fieldset>
                <button className="checkout-primary" type="submit">
                  Place Demo Order <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              </m.form>
              <m.div {...animation(reducedMotion, 0.12)}>
                <OrderSummary lines={lines} subtotalCents={subtotalCents} onEdit={openBag} />
              </m.div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
