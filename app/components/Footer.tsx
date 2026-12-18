import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_TEL } from "../data/contact";

const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/strategybyte" },
  { label: "Instagram", href: "https://www.instagram.com/strategybyte_au" },
  { label: "Facebook", href: "https://www.facebook.com/StrategyByteAU" },
];

export default function Footer() {
  return (
    <footer className="border-t border-navy-700 bg-navy">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-heading text-2xl font-extrabold tracking-tight text-cream">
              Strategy<span className="text-gold">Byte</span>
            </p>
            <p className="mt-4 max-w-sm text-slate">
              Digital strategy, technology, and marketing for your business.
              Products and services, built around the way you work.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-cream"
            >
              Book a session
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gold">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li><a className="text-slate transition-colors hover:text-cream" href="#products">Products</a></li>
              <li><a className="text-slate transition-colors hover:text-cream" href="#services">Services</a></li>
              <li><a className="text-slate transition-colors hover:text-cream" href="#contact">Contact</a></li>
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    className="text-slate transition-colors hover:text-cream"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gold">
              Contact
            </h2>
            <address className="mt-4 space-y-2.5 not-italic text-slate">
              <p>
                <a className="transition-colors hover:text-cream" href={`tel:${PHONE_TEL}`}>
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <a className="transition-colors hover:text-cream" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </p>
              <p>{ADDRESS}</p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-navy-700 pt-6 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>© StrategyByte Pty Ltd, 2026</p>
          <a
            className="transition-colors hover:text-cream"
            href="https://www.strategybyte.com.au/terms-and-condition"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms &amp; Policies<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
