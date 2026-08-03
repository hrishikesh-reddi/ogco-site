import { useEffect, useRef, useState } from 'react'

/**
 * Scroll-driven colour fill. Words start muted and turn to ink one after the
 * other as the block travels up the viewport, so the whole line ends in a
 * single colour rather than sitting permanently two-tone.
 *
 * Reduced motion gets the finished, fully filled state immediately.
 */
export default function FillText({ text, className = '' }) {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const start = window.innerHeight * 0.88 // begin as the block enters
      const end = window.innerHeight * 0.32 // complete well before it exits
      setProgress(Math.min(1, Math.max(0, (start - r.top) / (start - end))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    // A backgrounded tab suspends rAF, which would leave `raf` set forever and
    // silently drop every later scroll. Re-sync whenever the tab comes back.
    const onVisibility = () => {
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
      update()
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className={`transition-colors duration-[280ms] ease-out ${
            progress * words.length >= i + 0.5 ? 'text-ink' : 'text-gray-300'
          }`}
        >
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}
