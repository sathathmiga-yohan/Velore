import { useLayoutEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { gsap } from '../animations/gsap.js'
import SiteHeader from '../components/SiteHeader.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { articlePath, checkoutPath, collectionsPath, followRoute } from '../navigation.js'
import '../styles/contact.css'

const fields = [
  { id: 'full-name', label: 'Full name' },
  { id: 'email', label: 'Email address', type: 'email' },
  { id: 'subject', label: 'Subject' },
  { id: 'category', label: 'Inquiry category', type: 'select' },
  { id: 'message', label: 'Message', type: 'textarea', wide: true },
]

const categories = ['General Inquiry', 'Product Information', 'Order Assistance', 'Watch Care', 'Other']
const emptyFields = Object.fromEntries(fields.map(({ id }) => [id, '']))
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const assistance = [
  { title: 'Product inquiries', copy: 'Compare designs and see the details of each watch.', link: 'Explore Collections', href: collectionsPath() },
  { title: 'Collection guidance', copy: 'Find a watch that fits the way you dress and wear it.', link: 'Choosing Your Signature Timepiece', href: articlePath('choosing-your-signature-timepiece') },
  { title: 'Watch care', copy: 'Read about simple habits for looking after your watch.', link: 'Caring for Your Timepiece', href: articlePath('caring-for-your-timepiece') },
  { title: 'Demo order assistance', copy: 'Review your bag and try the demonstration checkout.', link: 'Open Demo Checkout', href: checkoutPath },
]

function validate(field, value) {
  if (field.type === 'select' && !categories.includes(value)) return 'Choose an inquiry category.'
  if (!value.trim()) return `Enter your ${field.label.toLowerCase()}.`
  if (field.type === 'email' && !emailPattern.test(value.trim())) return 'Enter a valid email address.'
  return ''
}

function ContactField({ field, value, error, onChange }) {
  const id = `contact-${field.id}`
  const control = {
    id,
    value,
    onChange: (event) => onChange(field, event.target.value),
    required: true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  }

  return (
    <div className={field.wide ? 'contact-field contact-field-wide' : 'contact-field'} data-contact-reveal>
      <label htmlFor={id}>{field.label}</label>
      {field.type === 'select' ? (
        <select {...control}>
          <option value="" disabled>Select a category</option>
          {categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea {...control} rows={5} />
      ) : (
        <input {...control} type={field.type ?? 'text'} />
      )}
      {error && <p className="contact-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

export default function ContactPage({ focusHeading }) {
  const reducedMotion = useReducedMotion()
  const page = useRef(null)
  const heading = useRef(null)
  const confirmation = useRef(null)
  const form = useRef(null)
  const submitted = useRef(false)
  const restarting = useRef(false)
  const [values, setValues] = useState(emptyFields)
  const [errors, setErrors] = useState({})
  const [complete, setComplete] = useState(false)

  useLayoutEffect(() => {
    if (focusHeading) heading.current?.focus({ preventScroll: true })
  }, [focusHeading])

  useLayoutEffect(() => {
    if (complete) confirmation.current?.focus()
    else if (restarting.current) {
      form.current?.querySelector('input')?.focus()
      restarting.current = false
    }
  }, [complete])

  useLayoutEffect(() => {
    if (reducedMotion) return undefined
    const context = gsap.context(() => {
      const entry = gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.contact-title-word', { yPercent: 108, duration: 0.75 }, 0)
        .from('.contact-intro p, .contact-photo', { opacity: 0, y: 10, duration: 0.65, stagger: 0.08 }, 0.06)
      const formParts = page.current.querySelectorAll('[data-contact-reveal]')
      if (formParts.length) entry.from(formParts, { opacity: 0, y: 8, duration: 0.52, stagger: 0.055 }, 0.15)

      const photo = page.current.querySelector('.contact-photo')
      gsap.fromTo(photo.querySelector('img'), { yPercent: -3 }, {
        yPercent: 3,
        ease: 'none',
        scrollTrigger: { trigger: photo, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
      })
    }, page)
    return () => context.revert()
  }, [reducedMotion])

  function changeField(field, value) {
    setValues(current => ({ ...current, [field.id]: value }))
    setErrors(current => current[field.id]
      ? { ...current, [field.id]: validate(field, value) }
      : current)
  }

  function sendMessage(event) {
    event.preventDefault()
    if (submitted.current) return
    const invalid = Object.fromEntries(fields.map(field => [field.id, validate(field, values[field.id])])
      .filter(([, error]) => error))
    setErrors(invalid)
    const firstInvalid = Object.keys(invalid)[0]
    if (firstInvalid) {
      form.current.querySelector(`#contact-${firstInvalid}`)?.focus()
      return
    }

    submitted.current = true
    setValues(emptyFields)
    setComplete(true)
  }

  function startAgain() {
    submitted.current = false
    restarting.current = true
    setComplete(false)
  }

  return (
    <div className="contact-page">
      <SiteHeader activePage="contact" />
      <main className="contact-main" ref={page}>
        <header className="contact-intro">
          <p className="contact-eyebrow">At your service</p>
          <h1 id="contact-heading" ref={heading} tabIndex={-1}>
            <span className="contact-title-mask"><span className="contact-title-word">Let's Begin a <em>Conversation.</em></span></span>
          </h1>
          <p>Whether you are discovering your first timepiece or exploring our collections, we are here to assist.</p>
        </header>

        <div className="contact-layout">
          <div className="contact-form-panel">
            {complete ? (
              <m.section className="contact-confirmation"
                initial={reducedMotion ? false : { opacity: 0, y: 9 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.42, ease: 'easeOut' }}
                aria-labelledby="contact-confirmation-title"
              >
                <Check size={29} aria-hidden="true" />
                <h2 id="contact-confirmation-title" ref={confirmation} tabIndex={-1}>Thank you for trying the form.</h2>
                <p>This was a demonstration. No actual message was sent, and your information has been cleared.</p>
                <button className="contact-primary" type="button" onClick={startAgain}>Write another message</button>
              </m.section>
            ) : (
              <form ref={form} className="contact-form" onSubmit={sendMessage} noValidate autoComplete="off" aria-labelledby="contact-form-title">
                <div data-contact-reveal>
                  <h2 id="contact-form-title">How can we help?</h2>
                  <p id="contact-demo-note" className="contact-demo-note">Demo form. Use sample information only.</p>
                </div>
                <div className="contact-fields">
                  {fields.map(field => <ContactField key={field.id} field={field} value={values[field.id]} error={errors[field.id]} onChange={changeField} />)}
                </div>
                <button className="contact-primary" type="submit" aria-describedby="contact-demo-note" data-contact-reveal>
                  Send Message <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
          <aside className="contact-assistance" aria-labelledby="contact-assistance-title">
            <figure className="contact-photo">
              <img
                src={`${import.meta.env.BASE_URL}images/brand/contact-watch.webp`}
                alt="Silver wristwatch with an ivory dial and dark leather strap resting on charcoal stone"
                decoding="async"
              />
            </figure>
            <h2 id="contact-assistance-title">Customer assistance</h2>
            <ul>
              {assistance.map(({ title, copy, link, href }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <a href={href} onClick={(event) => followRoute(event)}>{link} <ArrowUpRight size={14} aria-hidden="true" /></a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </main>
    </div>
  )
}
