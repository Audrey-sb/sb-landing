"use client";

import { useEffect, useState } from "react";

const SITE = "https://www.strategybyte.com.au";

const links: { href: string; label: string; external?: boolean }[] = [
  { href: "#products", label: "Products" },
  { href: "#services", label: "Services" },
  { href: `${SITE}/case-studies`, label: "Case studies", external: true },
  { href: `${SITE}/resources/byte-articles`, label: "Articles", external: true },
  { href: "#contact", label: "Contact" },
];

const ext = (l: { external?: boolean }) =>
  l.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-700/70 bg-navy/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          className="font-heading text-xl font-extrabold tracking-tight text-cream"
        >
          Strategy<span className="text-gold">Byte</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                {...ext(l)}
                className="text-sm font-medium text-slate transition-colors hover:text-cream"
              >
                {l.label}
                {l.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-cream sm:inline-flex"
          >
            Book a session
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-700 text-cream transition-colors hover:bg-navy-800 lg:hidden"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M4 4l12 12M16 4L4 16" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-navy-700 bg-navy lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  {...ext(l)}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-cream hover:bg-navy-800"
                >
                  {l.label}
                  {l.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex justify-center rounded-full bg-gold px-5 py-3 text-base font-semibold text-navy"
              >
                Book a session
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
