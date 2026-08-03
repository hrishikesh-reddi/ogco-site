import Reveal from './Reveal'

// TODO: replace CONTACT_EMAIL with the real O&G inbox. This is a placeholder;
// the deck and LinkedIn profile did not list a contact address.
const CONTACT_EMAIL = 'hello@ogco.ai'

export default function Contact() {
  return (
    <section id="contact" className="rule bg-gray-25">
      <div className="pad py-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
        <div>
          <Reveal as="h2" className="h-section max-w-[560px]">
            The autonomous enterprise needs <span className="hl">more than policy.</span>
          </Reveal>
          <Reveal as="p" delay={80} className="lede mt-5 max-w-[520px]">
            It needs a resilient, self-defending digital infrastructure. Partner with O&amp;G to
            orchestrate, audit and immunize your multi-agent networks, turning safe,
            production-scale AI automation into a competitive advantage rather than an open risk.
          </Reveal>
          <Reveal delay={160} className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-dark">
              Request a demo <span aria-hidden="true" className="arrow">›</span>
            </a>
            <a
              href="https://www.linkedin.com/in/lyra-nayak-b97791413/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Connect on LinkedIn
            </a>
          </Reveal>
        </div>

        <dl className="border border-gray-200 bg-paper divide-y divide-gray-200">
          {[
            ['Pilot programs', 'Enterprise teams moving multi-agent workflows into production.'],
            ['Research', 'Adversarial testing and threat intelligence for agent networks.'],
            ['Partnerships', 'Grant, venture and platform integration discussions.'],
          ].map(([term, desc], i) => (
            <Reveal key={term} delay={i * 90} className="px-6 py-6">
              <dt className="text-[15px] font-semibold tracking-tight">{term}</dt>
              <dd className="mt-1.5 text-[14px] leading-[1.5] text-gray-600">{desc}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
