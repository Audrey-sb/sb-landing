import Reveal from "./Reveal";
import TubesVisual from "./TubesVisual";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blue/20 blur-3xl"
      />
      <Reveal
        onLoad
        className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 md:pt-24 lg:grid-cols-2 lg:gap-10 lg:pb-28"
      >
        <div>
          <p
            data-reveal
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-navy-700 bg-navy-800 px-4 py-1.5 text-sm font-medium text-slate"
          >
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            AI &amp; automation agency · Sydney
          </p>
          <h1
            data-reveal
            className="font-heading text-5xl font-extrabold leading-[1.05] tracking-tight text-cream md:text-7xl"
          >
            Expertise for <span className="text-gold">your business.</span>
          </h1>
          <p data-reveal className="mt-6 max-w-xl text-lg text-slate">
            We combine AI, automation, strategy and marketing so your team
            spends less time on busywork and more time growing. One partner,
            the whole solution.
          </p>
          <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-cream"
            >
              Book a session
            </a>
            <a
              href="#products"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate/40 px-7 py-3.5 text-base font-semibold text-cream transition hover:border-cream hover:bg-navy-800"
            >
              Explore our products
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* 3D visual */}
        <div
          data-reveal
          className="relative mx-auto aspect-square w-full max-w-[34rem] lg:max-w-none"
        >
          <TubesVisual />
        </div>
      </Reveal>
    </section>
  );
}
