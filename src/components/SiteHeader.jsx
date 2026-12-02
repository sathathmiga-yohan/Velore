import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import useShoppingBag from '../hooks/useShoppingBag.js'
import { collectionsPath, contactPath, followRoute, homePath, journalPath, storyPath } from '../navigation.js'

const mark = `${import.meta.env.BASE_URL}images/brand/monogram.svg`

export default function SiteHeader({ activePage = 'home', onHome, collectionHref = collectionsPath() }) {
  const { count, drawer, openBag } = useShoppingBag()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key !== 'Escape' || !menuOpen) return
      setMenuOpen(false)
      event.currentTarget.querySelector('.menu-toggle')?.focus()
    }}>
      <a className="brand nav-reveal" href={homePath} aria-label="Veloré home" onClick={(event) => {
        setMenuOpen(false)
        followRoute(event, onHome)
      }}>
        <img src={mark} alt="" width="32" height="32" />
        <span>VELORÉ</span>
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav id="site-navigation" className="site-nav" data-open={menuOpen} aria-label="Main navigation">
        <a
          className={`nav-reveal${activePage === 'home' ? ' nav-active' : ''}`}
          href={homePath}
          aria-current={activePage === 'home' ? 'page' : undefined}
          onClick={(event) => {
            setMenuOpen(false)
            followRoute(event, onHome)
          }}
        >Home</a>
        <a
          className={`nav-reveal${activePage === 'collections' ? ' nav-active' : ''}`}
          href={collectionHref}
          aria-current={activePage === 'collections' ? 'page' : undefined}
          onClick={(event) => {
            setMenuOpen(false)
            followRoute(event)
          }}
        >Collections</a>
        <a
          className={`nav-reveal${activePage === 'story' ? ' nav-active' : ''}`}
          href={storyPath}
          aria-current={activePage === 'story' ? 'page' : undefined}
          onClick={(event) => {
            setMenuOpen(false)
            followRoute(event)
          }}
        >Our Story</a>
        <a
          className={`nav-reveal${activePage === 'journal' ? ' nav-active' : ''}`}
          href={journalPath}
          aria-current={activePage === 'journal' ? 'page' : undefined}
          onClick={(event) => {
            setMenuOpen(false)
            followRoute(event)
          }}
        >Journal</a>
        <a
          className={`nav-reveal${activePage === 'contact' ? ' nav-active' : ''}`}
          href={contactPath}
          aria-current={activePage === 'contact' ? 'page' : undefined}
          onClick={(event) => {
            setMenuOpen(false)
            followRoute(event)
          }}
        >Contact</a>
      </nav>
      <div className="header-actions">
        <button className="shop-link nav-reveal" type="button" disabled title="Shopping is coming soon" aria-label="Shop Now (coming soon)">
          Shop Now <span><ArrowUpRight size={15} aria-hidden="true" /></span>
        </button>
        <button
          className="header-bag nav-reveal"
          type="button"
          aria-label={`Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`}
          aria-haspopup="dialog"
          aria-controls="shopping-bag"
          aria-expanded={drawer === 'open'}
          onClick={(event) => {
            setMenuOpen(false)
            openBag(event.currentTarget)
          }}
        >
          <ShoppingBag size={18} aria-hidden="true" />
          {count > 0 && <span className="header-bag-count" aria-hidden="true">{count > 99 ? '99+' : count}</span>}
        </button>
      </div>
    </header>
  )
}
