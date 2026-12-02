import { useRef } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import SiteHeader from '../components/SiteHeader.jsx'
import CollectionShowcase from '../components/CollectionShowcase.jsx'
import CollectionPicker from '../components/CollectionPicker.jsx'
import MagneticButton from '../components/MagneticButton.jsx'
import WatchFeatures from '../components/WatchFeatures.jsx'
import { collections } from '../data/collections.js'
import useHeroMotion from '../hooks/useHeroMotion.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { collectionsPath } from '../navigation.js'

const backgrounds = `${import.meta.env.BASE_URL}images/backgrounds/`

export default function HomePage({ selected, onSelect, lenisRef }) {
  const heroRef = useRef(null)
  const stageRef = useRef(null)
  const reducedMotion = useReducedMotion()
  useHeroMotion(heroRef, stageRef, reducedMotion, lenisRef)
  const collection = collections[selected]

  function scrollTo(target) {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 0.9 })
    } else {
      window.scrollTo({ top: target, behavior: reducedMotion ? 'instant' : 'smooth' })
    }
  }

  return (
    <main>
      <section id="home" className="hero-shell" ref={heroRef} aria-label="Veloré introduction">
        <div className="hero-stage" ref={stageRef}>
          <div className="scenery" aria-hidden="true">
            <div className="landscape-reveal">
              <div className="landscape-parallax">
                <img className="landscape" src={`${backgrounds}alpine-dusk.webp`} alt="" fetchPriority="high" />
              </div>
            </div>
            <m.div className="scene-light" animate={{ '--scene-accent': collection.accent }} initial={false} transition={{ duration: reducedMotion ? 0 : 0.7 }} />
            <div className="scene-shade" />
          </div>

          <SiteHeader onHome={() => scrollTo(0)} />

          <div className="hero-copy">
            <p className="hero-kicker hero-detail">BEYOND THE MOMENT</p>
            <h1 className="hero-title">
              <span className="title-mask"><span className="title-word">Timeless</span></span>
              <span className="title-mask"><span className="title-word">Elegance.</span></span>
            </h1>
            <div className="current-collection hero-detail" aria-live="polite" aria-atomic="true">
              <span className="current-name">{collection.name}</span>
              <span className="current-material">{collection.material}</span>
            </div>
          </div>

          <div className="watch-placement">
            <div className="watch-parallax">
              <div className="watch-zoom">
                <div className="watch-entrance">
                  <AnimatePresence initial={false}>
                    <m.img
                      key={collection.id}
                      className="hero-watch"
                      src={collection.image}
                      alt={collection.alt}
                      width="840"
                      height="1040"
                      fetchPriority={selected === 0 ? 'high' : 'auto'}
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.985, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <div className="foreground-parallax" aria-hidden="true">
            <img src={`${backgrounds}alpine-foreground.webp`} alt="" />
          </div>
          <WatchFeatures features={collection.features} reducedMotion={reducedMotion} />

          <div className="hero-controls">
            <CollectionPicker selected={selected} onSelect={onSelect} />
            <MagneticButton href={collectionsPath()} reducedMotion={reducedMotion} />
          </div>
        </div>
      </section>
      <CollectionShowcase lenisRef={lenisRef} />
    </main>
  )
}
