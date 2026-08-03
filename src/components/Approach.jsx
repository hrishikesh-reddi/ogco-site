import Reveal from './Reveal'

const pillars = [
  {
    kicker: 'Category leadership',
    tint: '#e8eeff',
    body: 'O&G is built as the definitive infrastructure layer for the autonomous enterprise: the operational framework for the emerging Agentic AI TRiSM category, bridging raw autonomous agents and rigid enterprise requirements.',
  },
  {
    kicker: 'Innovation enabler',
    tint: '#e6f7f1',
    body: 'Security should not be the bottleneck. A pre-built orchestration and guardrail layer lets AI teams move complex multi-agent workflows out of risky pilots and into secure production far faster.',
  },
  {
    kicker: 'Risk and ROI alignment',
    tint: '#fff3d9',
    body: 'The return on an autonomous workforce cannot be realized without a dedicated TRiSM framework. O&G neutralizes catastrophic AI risk and unauthorized shadow deployments before they reach the balance sheet.',
  },
]

export default function Approach() {
  return (
    <section id="approach" className="rule">
      <div className="pad pt-20 pb-12">
        <Reveal as="h2" className="h-section max-w-[760px]">
          Not a bottleneck. <span className="hl">The reason you move faster.</span>
        </Reveal>
      </div>

      <div className="border-t border-gray-200 grid md:grid-cols-3 gap-px bg-gray-200">
        {pillars.map((p, i) => (
          <Reveal
            key={p.kicker}
            delay={i * 110}
            className="px-[clamp(20px,3vw,36px)] py-10 flex flex-col"
            style={{ background: p.tint }}
          >
            <h3 className="text-[22px] font-semibold tracking-tight leading-tight">{p.kicker}</h3>
            <p className="mt-3 text-[14.5px] leading-[1.55] text-gray-800">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
