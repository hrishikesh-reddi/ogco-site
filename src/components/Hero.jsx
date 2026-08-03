import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#08191f]">
      {/* Faint control-room grid, fading out before it reaches the text */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black_25%,transparent_72%)]" />
      {/* Orange signal glow from the top */}
      <div className="absolute -top-44 left-1/2 -translate-x-1/2 w-[680px] h-[380px] rounded-full bg-orange/[0.13] blur-[130px]" />
      {/* Settle the scene into the teal base at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0d2b33] via-[#0d2b33]/55 to-transparent" />

      <div className="relative pad pt-[clamp(56px,8vh,104px)] pb-[clamp(52px,9vh,112px)]">
        <div className="mx-auto max-w-[860px] text-center">
          <Reveal
            as="p"
            className="font-serif italic text-[clamp(15px,1.5vw,18px)] text-powder"
          >
            O&amp;G · Agentic AI TRiSM for the autonomous enterprise
          </Reveal>
          <Reveal
            as="h1"
            delay={80}
            className="mt-5 h-display text-[clamp(32px,5.2vw,58px)] leading-[1.3] text-paper"
          >
            <span className="mark">Every agent answers</span>
            <br />
            <span className="mark">to a control tower.</span>
          </Reveal>
          <Reveal
            as="p"
            delay={160}
            className="mx-auto mt-7 max-w-[560px] text-[clamp(15px,1.4vw,18px)] leading-[1.55] text-paper/85"
          >
            Centralized traffic control, firewall and immune system for multi-agent
            workflows in production.
          </Reveal>
          <Reveal delay={240} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="btn btn-dark">
              Request a demo <span aria-hidden="true" className="arrow">›</span>
            </a>
            <a href="#platform" className="btn bg-paper/90 text-ink hover:bg-paper">
              See the platform
            </a>
          </Reveal>
        </div>

        {/* Control-tower window: the photo lives in a framed monitor, not as wallpaper */}
        <Reveal
          delay={320}
          variant="media"
          className="mx-auto mt-[clamp(44px,7vh,72px)] max-w-[620px]"
        >
          <div className="relative rounded-2xl bg-paper shadow-[0_48px_100px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/20">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-t-2xl border-b border-gray-200 bg-gray-25">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[11px] font-medium tracking-[0.14em] text-gray-500 uppercase">
                ogco · control tower
              </span>
              <span className="ml-auto font-mono text-[11px] text-gray-400">
                live
              </span>
            </div>

            {/* The shot */}
            <div className="relative rounded-b-2xl overflow-hidden bg-[#0d2b33]">
              <video
                src={`${import.meta.env.BASE_URL}hero.mp4`}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto block"
              />
              {/* Faint scanlines so the low-res shot reads as a deliberate CRT view */}
              <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(8,25,31,0.05)_0px,rgba(8,25,31,0.05)_1px,transparent_1px,transparent_4px)]" />
              {/* HUD corner brackets */}
              <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-white/70" />
              <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-white/70" />
              <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-white/70" />
              <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-white/70" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
