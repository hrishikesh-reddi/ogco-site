import Reveal from './Reveal'

const layers = [
  {
    label: 'Orchestrate',
    title: 'Centralized traffic control',
    body: 'Every agent-to-agent and agent-to-tool call routes through one plane, bound to an identity, a workflow and a purpose before it executes.',
  },
  {
    label: 'Audit',
    title: 'Continuous, provable record',
    body: 'The platform builds and audits the agent network as it runs, producing the evidence trail that regulators and internal risk committees ask for.',
  },
  {
    label: 'Immunize',
    title: 'Adversarial resistance',
    body: 'Threat detection hardens the network against adversarial manipulation, so an exploit against one agent does not become an exploit against the estate.',
  },
]

export default function Platform() {
  return (
    <section id="platform" className="rule">
      <div className="pad pt-20 pb-12">
        <Reveal as="h2" className="h-section max-w-[880px]">
          Agentic AI TRiSM: <span className="hl">trust, risk and security management</span> for
          machines that act.
        </Reveal>
        <Reveal as="p" delay={100} className="lede mt-6 max-w-[640px]">
          O&amp;G is the secure orchestration layer for enterprise AI ecosystems: the control tower,
          the firewall and the immune system, delivered as one platform rather than three
          disconnected controls.
        </Reveal>
      </div>

      <div className="border-t border-gray-200 grid lg:grid-cols-3 gap-px bg-gray-200">
        {layers.map((l, i) => (
          <Reveal key={l.label} delay={i * 100} className="bg-paper px-[clamp(20px,3vw,36px)] py-9">
            <span className="eyebrow text-orange">{l.label}</span>
            <h3 className="mt-3 text-[19px] font-semibold tracking-tight">{l.title}</h3>
            <p className="mt-2.5 text-[14.5px] leading-[1.55] text-gray-700">{l.body}</p>
          </Reveal>
        ))}
      </div>

      <Reveal variant="media" className="border-t border-gray-200 bg-[#9fc0cc]">
        <img
          src={`${import.meta.env.BASE_URL}art/audit-trail.webp`}
          alt="Isometric dithered illustration of a shielded core exchanging audited traffic with connected terminals"
          className="pixel w-full h-auto"
        />
      </Reveal>
    </section>
  )
}
