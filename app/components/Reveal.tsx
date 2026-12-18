"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Elements inside to animate in sequence. Defaults to every `[data-reveal]`. */
  selector?: string;
  /** Animate immediately on load instead of when scrolled into view. */
  onLoad?: boolean;
  /** Seconds between each element. */
  stagger?: number;
};

/**
 * Fade/translate entrance for descendants marked `data-reveal`.
 * Content is left untouched (fully visible) under prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className,
  selector = "[data-reveal]",
  onLoad = false,
  stagger = 0.08,
}: RevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = gsap.utils.toArray<HTMLElement>(selector, root.current);
        if (!targets.length) return;
        gsap.from(targets, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: "power3.out",
          stagger,
          clearProps: "transform,opacity",
          ...(onLoad
            ? { delay: 0.1 }
            : {
                scrollTrigger: {
                  trigger: root.current,
                  start: "top 80%",
                  once: true,
                },
              }),
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
