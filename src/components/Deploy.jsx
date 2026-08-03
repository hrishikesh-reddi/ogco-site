import Reveal from './Reveal'

const steps = [
  {
    n: '1',
    title: 'Map the estate',
    body: 'O&G discovers the agents, tools and models already running in your organization, including the deployments that were never registered with anyone.',
  },
  {
    n: '2',
    title: 'Route through the plane',
    body: 'Agent traffic is moved onto the orchestration layer, where each call carries an identity, a scope and a policy decision made before execution.',
  },
  {
    n: '3',
    title: 'Audit and immunize',
    body: 'The network runs under continuous audit, and hardens as threat intelligence turns each observed attack into a defense across the whole estate.',
  },
]

export default function Deploy() {
  return (
    <section className="rule">
      <div className="grid lg:grid-cols-[1fr_0.85fr]">
        <div className="pad py-16">
          <Reveal as="h2" className="h-section max-w-[520px]">
            From ungoverned estate to <span className="hl">audited network.</span>
          </Reveal>
          <Reveal as="p" delay={100} className="lede mt-6 max-w-[500px]">
            O&amp;G slots in as infrastructure, not as another dashboard your teams have to
            remember to check.
          </Reveal>

          <ol className="mt-10 space-y-px bg-gray-200 border border-gray-200">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 100} className="bg-paper px-6 py-7 flex gap-5">
                <span className="font-mono text-[13px] text-orange pt-0.5 shrink-0">{s.n}</span>
                <div>
                  <h3 className="text-[16.5px] font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-gray-700">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal
          variant="media"
          className="bg-[#1348d8] border-t lg:border-t-0 lg:border-l border-gray-200 overflow-hidden"
        >
          <img
            src={`${import.meta.env.BASE_URL}art/server-immune.webp`}
            alt="Isometric dithered illustration of server racks carrying monitored traffic"
            className="pixel w-full h-full min-h-[320px] object-cover"
          />
        </Reveal>
      </div>
    </section>
  )
}
