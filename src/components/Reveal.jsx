import { useEffect, useRef, useState } from 'react'

/**
 * Fade-and-rise on scroll, driven by IntersectionObserver.
 *
 * `variant="media"` gives full-bleed art bands a slower, softer entrance.
 * `delay` staggers siblings in a grid. If IntersectionObserver is missing the
 * content shows immediately rather than staying stuck at opacity 0.
 */
export default function Reveal({
  as: Tag = 'div',
  variant = '',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-is-visible={visible ? 'true' : 'false'}
      style={delay ? { ...style, transitionDelay: `${200 + delay}ms` } : style}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}
