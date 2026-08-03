import Reveal from './Reveal'
import FillText from './FillText'

export default function Growth() {
  return (
    <section className="rule">
      <div className="pad pt-20 pb-14">
        <h2 className="h-display text-[clamp(34px,6.5vw,78px)] max-w-[1000px]">
          <FillText text="Don’t slow the agents down. Give them somewhere to answer." />
        </h2>
        <Reveal as="p" delay={100} className="lede mt-10 max-w-[720px]">
          As enterprises move from simple AI chatbots to complex multi-agent ecosystems, the trust
          layer stops being optional. O&amp;G is built to become the standard operational blueprint
          for enterprise automation, expanding its threat intelligence to preemptively immunize
          networks against next-generation adversarial attacks, and integrating directly with the
          enterprise software suites the digital workforce already touches.
        </Reveal>
      </div>

      <Reveal variant="media" className="border-t border-gray-200 bg-[#1a56a8]">
        <img
          src={`${import.meta.env.BASE_URL}art/crt-dashboard.webp`}
          alt="Dithered illustration of a retro control console displaying a live monitoring chart"
          className="pixel w-full h-auto"
        />
      </Reveal>
    </section>
  )
}
