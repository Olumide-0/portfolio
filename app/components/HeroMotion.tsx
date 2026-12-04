"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // No motion for visitors who ask their system to reduce it.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // On load
        gsap.from("[data-intro]", { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.7, ease: "power3.out" });

        // Scrolling away lifts and fades the headline block.
        gsap.to("[data-copy]", {
          y: -60,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 25%", scrub: 1 },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      {children}
    </div>
  );
}
