import Reveal from './Reveal'

const facts = [
  'Agents act on their own authority, across systems, without a human in the loop.',
  'A single compromised instruction propagates through every downstream agent.',
  'Traditional perimeters were never designed to police machine-to-machine intent.',
  'Shadow deployments scale faster than the policies meant to contain them.',
]

export default function Problem() {
  return (
    <section className="rule">
      <div className="pad pt-20 pb-12">
        <Reveal as="h2" className="h-section max-w-[880px]">
          Enterprises deployed a digital workforce{' '}
          <span className="hl-blue">without building it a perimeter.</span>
        </Reveal>
        <Reveal as="p" delay={100} className="lede mt-6 max-w-[620px]">
          Organizations are moving from single AI chatbots to dense networks of autonomous agents
          executing complex corporate workflows. Each new agent widens the surface where data can
          leak, instructions can be manipulated, and compliance can quietly fail.
        </Reveal>
      </div>

      <div className="grid lg:grid-cols-2 gap-px bg-gray-200 border-y border-gray-200">
        <ul className="bg-paper divide-y divide-gray-200">
          {facts.map((f, i) => (
            <Reveal
              as="li"
              key={f}
              delay={i * 90}
              className="flex gap-5 px-[clamp(20px,4vw,56px)] py-7"
            >
              <span className="font-mono text-[12px] text-orange pt-1 shrink-0">0{i + 1}</span>
              <p className="text-[15.5px] leading-[1.5] text-gray-800">{f}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal variant="media" className="bg-[#a8e0dc] overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}art/agent-swarm.webp`}
            alt="Isometric dithered illustration of a sprawling network of autonomous agent nodes linked to a central tower"
            className="pixel w-full h-full min-h-[340px] object-cover"
          />
        </Reveal>
      </div>
    </section>
  )
}
