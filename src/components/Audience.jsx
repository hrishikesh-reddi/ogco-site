import Reveal from './Reveal'

const audience = [
  {
    role: 'Chief Information Security Officers',
    need: 'Catastrophic AI risk and unauthorized shadow deployments, neutralized before they reach the organization.',
  },
  {
    role: 'Heads of AI Governance',
    need: 'Policy expressed once, then enforced automatically on every workflow the digital workforce runs.',
  },
  {
    role: 'Directors of Enterprise AI & Automation',
    need: 'Multi-agent workflows out of risky pilot phases and into secure production, considerably faster.',
  },
  {
    role: 'Enterprise Chief Information Officers',
    need: 'Return on an autonomous workforce, without betting the balance sheet on it behaving.',
  },
]

export default function Audience() {
  return (
    <section className="rule bg-gray-25">
      <div className="pad pt-14 pb-4">
        <Reveal as="h2" className="text-[clamp(20px,2.2vw,26px)] font-semibold tracking-tight max-w-[620px]">
          Built for the people who are <span className="hl">accountable</span> when an agent gets it
          wrong.
        </Reveal>
      </div>

      <div className="pad pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {audience.map((a, i) => (
            <Reveal
              key={a.role}
              delay={i * 90}
              className="group relative bg-paper border border-gray-200 rounded-xl p-5 pt-6 overflow-hidden transition-colors duration-300 hover:border-gray-400"
            >
              {/* accent rule that draws itself in on hover */}
              <span className="absolute top-0 left-0 h-[3px] w-full bg-orange origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

              <span className="font-mono text-[12px] text-gray-400 transition-colors duration-300 group-hover:text-orange">
                0{i + 1}
              </span>

              <h3 className="mt-3 text-[17px] font-semibold tracking-tight leading-[1.25] min-h-[42px]">
                {a.role}
              </h3>

              <p className="mt-3 pt-3 border-t border-gray-200 text-[13.5px] leading-[1.5] text-gray-600">
                {a.need}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
