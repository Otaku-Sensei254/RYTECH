import { useEffect, useState } from 'react'
import BrandLogo from './BrandLogo.jsx'

const MIN_DURATION_MS = 1250
const EXIT_DURATION_MS = 450

export default function PageLoader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('loading') // 'loading' | 'exiting' | 'done'

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const startTime = performance.now()
    let windowLoaded = document.readyState === 'complete'
    let rafId = 0
    let exitTimer = 0
    let doneTimer = 0

    const handleLoad = () => {
      windowLoaded = true
    }

    if (!windowLoaded) {
      window.addEventListener('load', handleLoad, { once: true })
    }

    const tick = (now) => {
      const elapsed = now - startTime
      const raw = Math.min(1, elapsed / MIN_DURATION_MS)
      // Smooth ease-out curve, hold at 94% until window load completes
      const eased = 1 - Math.pow(1 - raw, 3)
      const cap = windowLoaded ? 1 : 0.94
      const next = Math.min(cap, eased)
      setProgress(Math.round(next * 100))

      if (next >= 1 && windowLoaded) {
        exitTimer = window.setTimeout(() => {
          setPhase('exiting')
          document.body.style.overflow = prevOverflow
          doneTimer = window.setTimeout(() => {
            setPhase('done')
            if (onDone) onDone()
          }, EXIT_DURATION_MS)
        }, 180)
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
      window.removeEventListener('load', handleLoad)
      document.body.style.overflow = prevOverflow
    }
  }, [onDone])

  if (phase === 'done') return null

  return (
    <div
      className={`page-loader${phase === 'exiting' ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading RYTECH Computers, ${progress}%`}
    >
      <div className="page-loader-inner">
        <div className="page-loader-logo">
          <BrandLogo size={76} showText={false} />
        </div>
        <div className="page-loader-wordmark">RYTECH</div>
        <p className="page-loader-tagline">Computers &middot; Smartphones &middot; Accessories</p>

        <div className="page-loader-progress-wrap">
          <div className="page-loader-track" aria-hidden="true">
            <div
              className="page-loader-bar"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="page-loader-percent">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
