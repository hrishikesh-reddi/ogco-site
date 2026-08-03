import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f8f7f4]">
      {/* Faint control-room grid on the light field */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,16,16,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(16,16,16,0.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black_25%,transparent_72%)]" />
      {/* Soft orange signal glow from the top */}
      <div className="absolute -top-44 left-1/2 -translate-x-1/2 w-[680px] h-[380px] rounded-full bg-orange/[0.09] blur-[130px]" />

      <div className="relative pad pt-[clamp(44px,6vh,72px)] pb-[clamp(44px,6vh,72px)]">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Compact text block */}
          <div className="max-w-[540px]">
            <Reveal
              as="p"
              className="text-[clamp(13px,1.1vw,15px)] font-medium text-gray-500"
            >
              Agentic AI TRiSM for the autonomous enterprise
            </Reveal>
            <Reveal
              as="h1"
              delay={80}
              className="mt-4 h-section leading-[1.15] text-ink"
            >
              Every agent answers to <span className="hl">a control tower.</span>
            </Reveal>
            <Reveal
              as="p"
              delay={160}
              className="mt-5 max-w-[460px] text-[clamp(14px,1.2vw,16px)] leading-[1.55] text-gray-700"
            >
              Centralized traffic control, firewall and immune system for multi-agent
              workflows in production.
            </Reveal>
            <Reveal delay={240} className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-dark">
                Request a demo <span aria-hidden="true" className="arrow">›</span>
              </a>
              <a href="#platform" className="btn btn-ghost">
                See the platform
              </a>
            </Reveal>
          </div>

          {/* The CRT loop floats on the light field; its white ground blends away */}
          <Reveal delay={160} className="lg:ml-auto w-full max-w-[560px]">
            <div className="relative">
              <video
                src={`${import.meta.env.BASE_URL}hero.mp4`}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto block mix-blend-multiply"
              />
              {/* HUD corner brackets */}
              <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-ink/40" />
              <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-ink/40" />
              <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-ink/40" />
              <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-ink/40" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
