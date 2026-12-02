import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from '../animations/gsap.js'
import SiteHeader from '../components/SiteHeader.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { collectionsPath, followRoute } from '../navigation.js'
import '../styles/story.css'

const brandPath = `${import.meta.env.BASE_URL}images/brand/`

function StoryPhoto({ image, alt, priority = false }) {
  return (
    <figure className="story-photo">
      <img
        src={`${brandPath}${image}.webp`}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </figure>
  )
}

function StoryHeading({ children, id }) {
  return <h2 id={id} className="story-heading"><span className="story-mask"><span className="story-word">{children}</span></span></h2>
}

export default function StoryPage({ focusHeading }) {
  const story = useRef(null)
  const heading = useRef(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (focusHeading) heading.current?.focus({ preventScroll: true })
  }, [focusHeading])

  useLayoutEffect(() => {
    if (reducedMotion) return undefined

    const context = gsap.context(() => {
      const sections = gsap.utils.toArray('.story-section')
      sections.forEach((section, index) => {
        const timeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: index ? { trigger: section, start: 'top 90%', once: true } : undefined,
        })
        timeline.from(section.querySelectorAll('.story-word'), { yPercent: 108, duration: 0.8, stagger: 0.1 }, 0)
          .from(section.querySelectorAll('[data-story-detail]'), { opacity: 0, y: 11, duration: 0.62, stagger: 0.08 }, 0.14)

        const photo = section.querySelector('.story-photo')
        if (photo) timeline.from(photo, { opacity: 0, clipPath: 'inset(7% 0 7% 0)', duration: 0.9 }, 0.04)
      })

      const movement = story.current.querySelector('.story-precision .story-photo')
      gsap.fromTo(movement.querySelector('img'), { yPercent: -4 }, {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: movement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.55,
        },
      })
    }, story)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <div className="story-page">
      <SiteHeader activePage="story" />
      <main className="story-main" ref={story}>
        <section className="story-section story-opening" aria-labelledby="story-heading">
          <div className="story-copy">
            <p className="story-label" data-story-detail>Our Story</p>
            <h1 id="story-heading" tabIndex={-1} ref={heading}>
              <span className="story-mask"><span className="story-word">Beyond the</span></span>{' '}
              <span className="story-mask"><span className="story-word"><em>Measure of Time.</em></span></span>
            </h1>
            <p data-story-detail>Some objects become part of the way we remember a day. A watch can be one of them.</p>
          </div>
          <StoryPhoto image="story-watchmaker" alt="Watchmaker’s hands with tweezers above a mechanical movement on a dark workbench" priority />
        </section>

        <section className="story-section story-philosophy" aria-labelledby="story-philosophy-title">
          <StoryPhoto image="story-studio" alt="A quiet watchmaking workbench with a loupe, hand tools, and a movement holder" />
          <div className="story-copy">
            <StoryHeading id="story-philosophy-title">Our Philosophy</StoryHeading>
            <p data-story-detail>Veloré is a fictional watch design project shaped by a simple idea: the right watch should feel like part of the person wearing it. We look for individuality in proportion, typography and the way a dial catches the light.</p>
            <p data-story-detail>Precision gives the design its clarity. Elegance is knowing when to stop.</p>
          </div>
        </section>

        <section className="story-section story-precision" aria-labelledby="story-precision-title">
          <div className="story-copy">
            <StoryHeading id="story-precision-title">The Art of Precision</StoryHeading>
            <p data-story-detail>A mechanical movement rewards a closer look. The teeth of a brass wheel, the sheen of a steel bridge and the tiny screws that hold it all together have a beauty of their own.</p>
          </div>
          <StoryPhoto image="story-movement" alt="Macro photograph of a mechanical movement with steel bridges, screwheads, and brass gears" />
        </section>

        <section className="story-section story-endurance" aria-labelledby="story-endurance-title">
          <div className="story-copy">
            <StoryHeading id="story-endurance-title">Designed to Endure</StoryHeading>
            <p data-story-detail>A legible dial, a well-proportioned case and leather with a little texture are choices that feel as considered years from now as they do today.</p>
            <p data-story-detail>Each collection takes those ideas in a different direction, leaving room for your own taste.</p>
          </div>
          <StoryPhoto image="story-stone" alt="Rose-gold wristwatch with a dark leather strap resting on honed basalt" />
        </section>

        <section className="story-section story-discover" aria-labelledby="story-discover-title">
          <StoryHeading id="story-discover-title">Discover Your <em>Timepiece.</em></StoryHeading>
          <a className="story-cta" href={collectionsPath()} onClick={(event) => followRoute(event)} data-story-detail>
            Explore Collections <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </section>
      </main>
    </div>
  )
}
