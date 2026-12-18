import Reveal from "./Reveal";

type Product = {
  name: string;
  tagline: string;
  description: string;
  cta: string;
  href: string;
  external?: boolean;
  soon?: boolean;
  icon: React.ReactNode;
};

const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const products: Product[] = [
  {
    name: "ByteForms",
    tagline: "Forms, bookings & responses",
    description:
      "Capture, track and organise every response in one simple platform, with scheduling and booking built in.",
    cta: "Learn more",
    href: "https://www.strategybyte.com.au/byteforms",
    external: true,
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    name: "ByteChat",
    tagline: "Website chat that converts",
    description:
      "Answers questions, captures leads and takes bookings on your website while you get on with the work.",
    cta: "Try ByteChat",
    href: "#contact",
    icon: (
      <svg {...iconProps}>
        <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.4A8 8 0 1 1 21 12z" />
        <path d="M9 11h6M9 14h4" />
      </svg>
    ),
  },
  {
    name: "ByteOps",
    tagline: "AI agents & workflow automation",
    description:
      "AI agents and workflow automation that take routine tasks off your team's plate.",
    cta: "Join the waitlist",
    href: "#contact",
    soon: true,
    icon: (
      <svg {...iconProps}>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="12" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="M8.5 6H12a2 2 0 0 1 2 2v1.5M8.5 18H12a2 2 0 0 0 2-2v-1.5M15.5 12H12" />
      </svg>
    ),
  },
  {
    name: "ByteVoice",
    tagline: "The AI receptionist",
    description:
      "Answers every call, books the job and follows up, day or night.",
    cta: "Visit ByteVoice",
    href: "https://bytevoice.com.au/",
    external: true,
    icon: (
      <svg {...iconProps}>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      </svg>
    ),
  },
];

export default function Products() {
  return (
    <section id="products" className="scroll-mt-16 bg-navy-800/40 py-20 md:py-28">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p data-reveal className="text-sm font-semibold uppercase tracking-widest text-gold">
            Our products
          </p>
          <h2
            data-reveal
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-cream md:text-5xl"
          >
            Tools that lighten the load.
          </h2>
          <p data-reveal className="mt-4 text-lg text-slate">
            Four products built around the way you work, from capturing leads to
            answering the phone.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.name} data-reveal className="flex">
              <a
                href={p.href}
                {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group relative flex w-full flex-col rounded-2xl border border-navy-700 bg-navy-800 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:bg-navy-700/60 hover:shadow-xl hover:shadow-black/30"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
                    {p.icon}
                  </span>
                  {p.soon && (
                    <span className="rounded-full border border-gold/50 px-2.5 py-1 text-xs font-semibold text-gold">
                      Coming soon
                    </span>
                  )}
                </div>
                <h3 className="mt-6 font-heading text-2xl font-bold text-cream">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold">{p.tagline}</p>
                <p className="mt-3 flex-1 text-slate">{p.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cream">
                  {p.cta}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                  {p.external && <span className="sr-only">(opens in a new tab)</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
