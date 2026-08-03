// The O&G mark: two overlapping rings, taken from the company profile deck's
// cover motif. `tone` lets the footer invert it without a second asset.
export default function Logo({ className = '', tone = 'ink' }) {
  const stroke = tone === 'paper' ? '#ffffff' : 'currentColor'
  return (
    <svg viewBox="0 0 44 26" fill="none" className={className} aria-hidden="true">
      <circle cx="14" cy="13" r="10.5" stroke={stroke} strokeWidth="3" />
      <circle cx="30" cy="13" r="10.5" stroke={stroke} strokeWidth="3" />
    </svg>
  )
}
