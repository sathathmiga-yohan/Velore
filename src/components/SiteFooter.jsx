import { m } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { collections } from '../data/collections.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import useShoppingBag from '../hooks/useShoppingBag.js'
import { collectionsPath, contactPath, followRoute, homePath, journalPath, storyPath } from '../navigation.js'
import '../styles/footer.css'

const mark = `${import.meta.env.BASE_URL}images/brand/monogram.svg`
const discover = [
  { label: 'Home', href: homePath },
  { label: 'Our Story', href: storyPath },
  { label: 'Journal', href: journalPath },
  { label: 'Contact', href: contactPath },
]

const groupMotion = {
  hidden: { opacity: 0.45, y: 8 },
  still: { opacity: 1, y: 0, transition: { duration: 0 } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } },
}

function FooterGroup({ title, children }) {
  return (
    <m.nav aria-label={title} className="footer-group" variants={groupMotion}>
      <h2>{title}</h2>
      <ul>{children}</ul>
    </m.nav>
  )
}

function FooterLink({ href, children, onCurrent }) {
  return <li><a href={href} onClick={(event) => followRoute(event, onCurrent)}>{children}</a></li>
}

export default function SiteFooter({ lenisRef }) {
  const reducedMotion = useReducedMotion()
  const { drawer, openBag } = useShoppingBag()

  function backToTop() {
    document.querySelector('.site-header .brand')?.focus({ preventScroll: true })
    if (!reducedMotion && lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 })
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <m.div
          className="footer-grid"
          initial={reducedMotion ? false : 'hidden'}
          animate={reducedMotion ? 'still' : undefined}
          whileInView={reducedMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.08 }}
          variants={{ hidden: {}, still: {}, visible: { transition: { staggerChildren: 0.065 } } }}
        >
          <m.div className="footer-brand" variants={groupMotion}>
            <a href={homePath} className="brand" aria-label="Veloré home" onClick={(event) => followRoute(event, backToTop)}>
              <img src={mark} alt="" width="32" height="32" />
              <span>VELORÉ</span>
            </a>
            <p>Time is more than a measure. It is an expression of who you are.</p>
          </m.div>

          <FooterGroup title="Collections">
            {collections.map(({ id, name }) => <FooterLink key={id} href={collectionsPath(id)} onCurrent={backToTop}>{name}</FooterLink>)}
          </FooterGroup>

          <FooterGroup title="Discover">
            {discover.map(({ label, href }) => <FooterLink key={href} href={href} onCurrent={backToTop}>{label}</FooterLink>)}
          </FooterGroup>

          <FooterGroup title="Client Assistance">
            <FooterLink href={collectionsPath()} onCurrent={backToTop}>Explore Collections</FooterLink>
            <li>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-controls="shopping-bag"
                aria-expanded={drawer === 'open'}
                onClick={(event) => openBag(event.currentTarget)}
              >Shopping Bag</button>
            </li>
            <FooterLink href={contactPath} onCurrent={backToTop}>Contact</FooterLink>
          </FooterGroup>
        </m.div>

        <div className="footer-bottom">
          <div className="footer-note">
            <p>Copyright © 2026 VELORÉ. <span>Timeless Elegance.</span></p>
            <p>Veloré is a fictional portfolio brand.</p>
          </div>
          <button type="button" className="footer-top" onClick={backToTop}>
            Back to Top <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
