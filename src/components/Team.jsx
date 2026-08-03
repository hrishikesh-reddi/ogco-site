import Reveal from './Reveal'

const team = [
  {
    name: 'Lyra Nayak',
    role: 'Founder & CEO',
    photo: `${import.meta.env.BASE_URL}team/lyra.webp`,
    body: 'Guides the strategic vision and operational leadership of O&G, driving the Agentic AI TRiSM category and overseeing the centralized secure orchestration layer, firewall architectures and internal immunization systems.',
  },
  {
    name: 'Arpita Das',
    role: 'Co-founder',
    photo: `${import.meta.env.BASE_URL}team/arpita.webp`,
    body: 'Drives operational and technological execution: the practical deployment of the platform, and the engineering of the secure orchestration layer into complex enterprise infrastructures.',
  },
  {
    name: 'Priyanshi Pattnaik',
    role: 'Co-founder & Technical Lead',
    photo: `${import.meta.env.BASE_URL}team/priyanshi.webp`,
    body: 'Leads core engineering and architecture, translating security frameworks into robust code and building the proprietary algorithms behind the platform’s AI firewall and internal immune systems.',
  },
]

export default function Team() {
  return (
    <section id="team" className="rule">
      <div className="pad pt-20 pb-12">
        <Reveal as="h2" className="h-section max-w-[640px]">
          The people <span className="hl">building it.</span>
        </Reveal>
      </div>

      <div className="border-t border-gray-200 grid md:grid-cols-3 gap-px bg-gray-200">
        {team.map((m, i) => (
          <Reveal
            as="article"
            key={m.name}
            delay={i * 110}
            className="bg-paper flex flex-col group"
          >
            <div className="bg-gray-100 aspect-[4/5] overflow-hidden">
              <img
                src={m.photo}
                alt={`Portrait of ${m.name}`}
                loading="lazy"
                width="640"
                height="800"
                className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="px-[clamp(20px,2.4vw,28px)] py-7">
              <h3 className="text-[19px] font-semibold tracking-tight">{m.name}</h3>
              <p className="eyebrow mt-1.5">{m.role}</p>
              <p className="mt-3.5 text-[14px] leading-[1.55] text-gray-700">{m.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
