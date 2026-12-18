import Reveal from "./Reveal";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_TEL } from "../data/contact";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 py-20 md:py-28">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-navy-700 bg-navy-800 px-6 py-14 text-center sm:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
          />
          <div className="relative">
            <p data-reveal className="text-sm font-semibold uppercase tracking-widest text-gold">
              Contact
            </p>
            <h2
              data-reveal
              className="mx-auto mt-3 max-w-2xl font-heading text-3xl font-extrabold tracking-tight text-cream md:text-5xl"
            >
              Let&apos;s make it together.
            </h2>
            <p data-reveal className="mx-auto mt-4 max-w-xl text-lg text-slate">
              Book a session or give us a call. Tell us how your business runs
              and we&apos;ll show you what to fix first.
            </p>

            <div data-reveal className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${PHONE_TEL}`}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-lg font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-cream"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-transform group-hover:rotate-12"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                </svg>
                <span>
                  <span className="sr-only">Call us on </span>
                  {PHONE_DISPLAY}
                </span>
              </a>
              <a
                href={`mailto:${EMAIL}?subject=Book%20a%20session`}
                className="inline-flex items-center justify-center rounded-full border border-slate/40 px-8 py-4 text-lg font-semibold text-cream transition hover:border-cream hover:bg-navy-700/60"
              >
                Email us
              </a>
            </div>

            <p data-reveal className="mt-7 text-sm text-slate">
              {ADDRESS}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
