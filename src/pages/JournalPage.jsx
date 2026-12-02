import { useLayoutEffect, useRef } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { gsap } from '../animations/gsap.js'
import SiteHeader from '../components/SiteHeader.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { articles } from '../data/articles.js'
import { articlePath, followRoute, journalPath } from '../navigation.js'
import '../styles/journal.css'

function Cover({ entry, priority = false }) {
  return (
    <div className="journal-cover">
      <img src={entry.cover} alt={entry.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
    </div>
  )
}

function ArticleMeta({ entry }) {
  return <p className="journal-meta"><span>{entry.category}</span><span>{entry.minutes} min read</span></p>
}

function ArticleCard({ entry, featured = false, headingTag: Heading = 'h2' }) {
  return (
    <article className={`journal-card${featured ? ' journal-featured' : ''}`} data-journal-reveal>
      <a href={articlePath(entry.slug)} onClick={(event) => followRoute(event)} aria-labelledby={`journal-card-${entry.id}`}>
        <Cover entry={entry} priority={featured} />
        <div className="journal-card-copy">
          {featured && <p className="journal-eyebrow">Featured article</p>}
          <ArticleMeta entry={entry} />
          <Heading className="journal-card-title" id={`journal-card-${entry.id}`}>{entry.title}</Heading>
          <p className="journal-excerpt">{entry.introduction}</p>
          <span className="journal-read">Read the story <ArrowUpRight size={16} aria-hidden="true" /></span>
        </div>
      </a>
    </article>
  )
}

function BackToJournal() {
  return (
    <a className="journal-back" href={journalPath} onClick={(event) => followRoute(event)}>
      <ArrowLeft size={17} aria-hidden="true" /> Back to Journal
    </a>
  )
}

function ArticleContent({ entry, heading }) {
  const related = entry.related.map(id => articles.find(item => item.id === id))

  return (
    <>
      <article className="journal-article">
        <header className="journal-article-header">
          <BackToJournal />
          <ArticleMeta entry={entry} />
          <h1 id="journal-heading" ref={heading} tabIndex={-1}>
            <span className="journal-mask"><span className="journal-word">{entry.title}</span></span>
          </h1>
        </header>
        <div className="journal-article-image" data-journal-reveal><Cover entry={entry} priority /></div>
        <div className="journal-prose">
          <p className="journal-lede">{entry.introduction}</p>
          {entry.sections.map(({ heading: title, paragraphs }) => (
            <section key={title} data-journal-reveal>
              <h2>{title}</h2>
              {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          {entry.source && <p className="journal-source">Further reading: <a href={entry.source.url}>{entry.source.title}</a>.</p>}
        </div>
      </article>
      <section className="journal-related" aria-labelledby="journal-related">
        <h2 id="journal-related">Related articles</h2>
        <div className="journal-grid">{related.map(item => <ArticleCard key={item.id} entry={item} headingTag="h3" />)}</div>
        <BackToJournal />
      </section>
    </>
  )
}

export default function JournalPage({ slug, focusHeading }) {
  const page = useRef(null)
  const heading = useRef(null)
  const reducedMotion = useReducedMotion()
  const entry = slug === null ? undefined : articles.find(article => article.slug === slug)
  const missing = slug !== null && !entry

  useLayoutEffect(() => {
    document.title = entry ? `${entry.title} — Veloré Journal` : missing ? 'Article not found — Veloré' : 'Journal — Veloré'
  }, [entry, missing])

  useLayoutEffect(() => {
    if (focusHeading) heading.current?.focus({ preventScroll: true })
  }, [focusHeading])

  useLayoutEffect(() => {
    if (reducedMotion || missing) return undefined
    const context = gsap.context(() => {
      gsap.from('.journal-word', { yPercent: 108, duration: 0.76, ease: 'power3.out' })
      const lede = page.current.querySelector('.journal-intro .journal-excerpt, .journal-article-header .journal-meta')
      gsap.from(lede, { y: 9, opacity: 0, duration: 0.57, delay: 0.08, ease: 'power2.out' })

      gsap.utils.toArray('[data-journal-reveal]').forEach(element => {
        gsap.from(element, {
          y: 13,
          opacity: 0,
          duration: 0.62,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        })
      })
      const cover = page.current.querySelector('.journal-article-image .journal-cover')
      if (cover) {
        gsap.fromTo(cover.querySelector('img'), { yPercent: -4 }, {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: cover, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        })
      }
    }, page)
    return () => context.revert()
  }, [reducedMotion, missing])

  return (
    <div className="journal-page">
      <SiteHeader activePage="journal" />
      <main className="journal-main" ref={page}>
        {entry ? <ArticleContent entry={entry} heading={heading} /> : missing ? (
          <div className="journal-missing">
            <p className="journal-eyebrow">The Veloré Journal</p>
            <h1 id="journal-heading" ref={heading} tabIndex={-1}>Article not found.</h1>
            <p className="journal-excerpt">This article isn’t in the Journal.</p>
            <BackToJournal />
          </div>
        ) : (
          <>
            <header className="journal-intro">
              <p className="journal-eyebrow">The Veloré Journal</p>
              <h1 id="journal-heading" ref={heading} tabIndex={-1}>
                <span className="journal-mask"><span className="journal-word">Stories Beyond <em>Time.</em></span></span>
              </h1>
              <p className="journal-excerpt">Perspectives on craftsmanship, design, and the art of timekeeping.</p>
            </header>
            <ArticleCard entry={articles[0]} featured />
            <section className="journal-supporting" aria-label="More from the Journal">
              <div className="journal-grid">{articles.slice(1).map(item => <ArticleCard key={item.id} entry={item} />)}</div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}
