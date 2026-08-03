import Glyph from './Glyph'
import Reveal from './Reveal'

const capabilities = [
  {
    glyph: 'route',
    tint: '#eef2ff',
    title: 'Centralized traffic control',
    body: 'Every call between agents, tools and models passes through a single mediated plane instead of a mesh nobody owns.',
  },
  {
    glyph: 'gate',
    tint: '#fff1ec',
    title: 'Inline AI firewall',
    body: 'Policy is evaluated per call, before execution, rather than sampled after the fact when the damage is already done.',
  },
  {
    glyph: 'shield',
    tint: '#eefaf6',
    title: 'Adversarial immunization',
    body: 'The platform hardens agent networks against manipulation, and carries what it learns from one exploit across the estate.',
  },
  {
    glyph: 'identity',
    tint: '#f5f2ff',
    title: 'Agent identity & scope',
    body: 'Each agent gets a bounded identity: which systems it may reach, which data it may hold, which actions it may take alone.',
  },
  {
    glyph: 'leak',
    tint: '#fffbe8',
    title: 'Data-leak prevention',
    body: 'Sensitive material is caught inside your boundary, before an autonomous workflow forwards it somewhere you cannot recall it from.',
  },
  {
    glyph: 'ledger',
    tint: '#eef7ff',
    title: 'Immutable audit trail',
    body: 'A complete, tamper-evident record of what every agent did and why. The evidence base for regulators and risk committees.',
  },
  {
    glyph: 'compliance',
    tint: '#f4f3f0',
    title: 'Compliance enforcement',
    body: 'Regulatory posture is expressed once as policy and applied automatically to every workflow the digital workforce runs.',
  },
  {
    glyph: 'discover',
    tint: '#fdf0f5',
    title: 'Shadow deployment discovery',
    body: 'Unauthorized agents surface before they reach production scale, closing the gap between what is governed and what is running.',
  },
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="rule">
      <div className="pad pt-20 pb-12">
        <Reveal as="h2" className="h-section max-w-[760px]">
          Anything your agents can do, <span className="hl">O&amp;G can govern.</span>
        </Reveal>
        <Reveal as="p" delay={100} className="lede mt-6 max-w-[600px]">
          One control plane covering the full lifecycle of an autonomous workflow, from the identity
          that starts it to the record that outlives it.
        </Reveal>
      </div>

      <div className="border-t border-gray-200 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
        {capabilities.map((c, i) => (
          <Reveal
            as="article"
            key={c.title}
            delay={(i % 4) * 90}
            className="group bg-paper p-5 flex flex-col"
          >
            <div
              className="rounded-lg border border-gray-200 h-[128px] grid place-items-center overflow-hidden transition-colors duration-300 group-hover:border-gray-400"
              style={{ background: c.tint }}
            >
              <span className="transition-transform duration-500 ease-out group-hover:scale-[1.06]">
                <Glyph name={c.glyph} />
              </span>
            </div>
            <h3 className="mt-4 text-[15.5px] font-semibold tracking-tight leading-snug">
              {c.title}
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-gray-600">{c.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
