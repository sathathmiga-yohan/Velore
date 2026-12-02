import { m } from 'framer-motion'

const connectors = [
  'M 1 76 C 62 76, 67 12, 127 12',
  'M 1 34 C 58 34, 83 75, 127 75',
]

export default function WatchFeatures({ features, reducedMotion }) {
  return (
    <div className="watch-features">
      {features.map((feature, index) => (
        <m.div
          className={`watch-feature watch-feature-${index + 1}`}
          key={feature}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.18 }}
        >
          <svg className="feature-line" viewBox="0 0 130 88" fill="none" aria-hidden="true">
            <m.path
              d={connectors[index]}
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reducedMotion ? 0 : 1.1, delay: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
            />
          </svg>
          <span className="feature-dot" aria-hidden="true" />
          <span>{feature}</span>
        </m.div>
      ))}
    </div>
  )
}
