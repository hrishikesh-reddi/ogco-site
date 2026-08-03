import { useEffect, useState } from 'react'
import Logo from './Logo'

const links = [
  { label: 'Platform', href: '#platform' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Approach', href: '#approach' },
  { label: 'Team', href: '#team' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Lock scroll while the mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Scroll spy: whichever section owns the upper band of the viewport wins
  useEffect(() => {
    const ids = links.map(l => l.href.slice(1))
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const seen = new Map()
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => seen.set(e.target.id, e.intersectionRatio))
        const best = [...seen.entries()]
          .filter(([, ratio]) => ratio > 0)
          .sort((a, b) => b[1] - a[1])[0]
        setActive(best ? best[0] : '')
      },
      { threshold: [0, 0.15, 0.4, 0.75], rootMargin: '-60px 0px -55% 0px' },
    )
    sections.forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-shell mx-auto pad h-[60px] flex items-center justify-between gap-8">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
          <span className="w-9 h-9 rounded-[7px] bg-ink grid place-items-center">
            <Logo className="w-[19px] text-paper" tone="paper" />
          </span>
          <span className="text-[17px] font-bold tracking-tight">O&amp;G</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => {
            const isActive = active === l.href.slice(1)
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'true' : undefined}
                className={`px-3 py-1.5 rounded-md text-[14.5px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-orange bg-orange/[0.09]'
                    : 'text-ink hover:text-orange hover:bg-orange/[0.07]'
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="px-3 py-1.5 rounded-md text-[14.5px] font-semibold text-ink hover:text-orange hover:bg-orange/[0.07] transition-colors duration-200"
          >
            Contact
          </a>
          <a href="#contact" className="btn btn-dark">
            Request a demo <span aria-hidden="true" className="arrow">›</span>
          </a>
        </div>

        <button
          className="md:hidden w-9 h-9 grid place-items-center rounded-lg border border-gray-200"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 4.5h12M2 11.5h12" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200 bg-paper pad py-5 flex flex-col gap-1">
          {[...links, { label: 'Contact', href: '#contact' }].map(l => {
            const isActive = active === l.href.slice(1)
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`px-3 py-2.5 rounded-md text-[16px] font-semibold ${
                  isActive ? 'text-orange bg-orange/[0.09]' : 'text-ink'
                }`}
              >
                {l.label}
              </a>
            )
          })}
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-dark self-start mt-3 ml-3">
            Request a demo <span aria-hidden="true" className="arrow">›</span>
          </a>
        </div>
      )}
    </header>
  )
}
