import Reveal from "./Reveal";

const services = [
  {
    title: "Web development",
    text: "Custom websites, eCommerce, redesigns, and ongoing support.",
  },
  {
    title: "Digital marketing & SEO",
    text: "Search visibility, paid campaigns, and conversion optimisation.",
  },
  {
    title: "Content marketing",
    text: "Useful content that helps customers understand and choose you.",
  },
  {
    title: "Business & AI consultancy",
    text: "Map how your business runs, then decide what to fix first.",
  },
  {
    title: "Brand strategy & design",
    text: "Positioning, visual identity, and consistent messaging.",
  },
  {
    title: "Corporate AI training",
    text: "Hands-on AI and automation training for your whole team.",
  },
  {
    title: "AI video commercials",
    text: "Cinema-grade commercials, produced with AI.",
  },
];

export default function Services() {
  return (
    <section id="services" className="on-light scroll-mt-16 bg-cream py-20 text-navy md:py-28">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p data-reveal className="text-sm font-bold uppercase tracking-widest text-blue">
            Our services
          </p>
          <h2
            data-reveal
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight md:text-5xl"
          >
            Every channel, under one roof.
          </h2>
          <p data-reveal className="mt-4 text-lg text-navy/80">
            Strategy, creativity and technology from one team, so you get the
            whole solution, not just one part of it.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-navy/15 bg-navy/15 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              className="group bg-cream p-7 transition-colors duration-300 hover:bg-white"
            >
              <span className="font-heading text-sm font-bold text-blue">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-navy/80">{s.text}</p>
              <span
                aria-hidden="true"
                className="mt-5 block h-0.5 w-8 bg-navy transition-all duration-300 group-hover:w-16 group-hover:bg-blue"
              />
            </li>
          ))}
          <li
            data-reveal
            className="on-dark flex flex-col justify-center bg-navy p-7 text-cream lg:col-span-2"
          >
            <h3 className="font-heading text-xl font-bold">Not sure where to start?</h3>
            <p className="mt-2 text-slate">
              Tell us how your business runs and we&apos;ll map what to fix first.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-cream"
            >
              Request a call <span aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
