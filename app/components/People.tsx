"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const label =
  "absolute z-10 whitespace-nowrap rounded-[calc(22*var(--u))] rounded-bl-none px-[max(8px,calc(18*var(--u)))] py-[max(4px,calc(9*var(--u)))] text-[max(10px,calc(19*var(--u)))] text-white";

// The two photos lean away from each other from the bottom, forming a V.
const card =
  "relative h-[calc(430*var(--u))] w-[calc(320*var(--u))] origin-bottom overflow-hidden rounded-[calc(30*var(--u))]";

const paragraph =
  "mx-auto px-4 text-[max(14px,calc(21*var(--u)))] leading-[1.3]";

export default function People() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const playOnView = (trigger: string) => ({
          trigger,
          start: "top 80%",
          toggleActions: "play none none reverse",
        });

        // Heading: one letter after another.
        SplitText.create("h2", {
          type: "words,chars",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.chars, {
              y: 48,
              opacity: 0,
              duration: 0.6,
              ease: "back.out(1.7)",
              stagger: 0.04,
              scrollTrigger: playOnView("h2"),
            }),
        });

        // Paragraphs: one line after another.
        gsap.utils.toArray<HTMLElement>("p[data-copy]").forEach((element) => {
          SplitText.create(element, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.lines, {
                yPercent: 110,
                duration: 0.8,
                ease: "power4.out",
                stagger: 0.1,
                scrollTrigger: {
                  trigger: element,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                },
              }),
          });
        });

        // Photos start upright together, then open into the V.
        gsap
          .timeline({ scrollTrigger: playOnView("[data-photos]") })
          .from("[data-photo]", { y: 80, opacity: 0, duration: 0.6 })
          .from(
            "[data-photo]",
            { rotation: 0, duration: 0.9, ease: "back.out(1.6)" },
            0.2,
          )
          .from(
            "[data-label]",
            { scale: 0, duration: 0.4, ease: "back.out(2)", stagger: 0.12 },
            "-=0.4",
          );
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="overflow-hidden bg-black pb-[max(24px,calc(36*var(--u)))] pt-[max(56px,calc(90*var(--u)))] text-center font-display text-[#ece8e3] [--u:min(1px,0.125vw)] sm:[--u:min(1px,0.1svh,0.075vw)]"
    >
      <h2 className="px-4 text-[max(28px,calc(70*var(--u)))] font-extrabold leading-tight">
        I grow best <span className="text-accent">around other builders</span>
      </h2>
      <p
        data-copy
        className={`${paragraph} mt-[max(12px,calc(16*var(--u)))] max-w-[max(360px,calc(900*var(--u)))]`}
      >
        I learn fastest around people who build great things. I’m part of a small
        circle of developers exploring front-end craft, from React performance to
        server-side rendering in Next.js.
      </p>

      <div
        data-photos
        className="relative mx-auto mt-[calc(110*var(--u))] flex w-[calc(660*var(--u))] justify-between"
      >
        {/* Soft green shape behind the left photo. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute -left-[16%] top-[22%] w-[52%] -rotate-12 fill-[#23654a]"
        >
          <circle cx="32" cy="32" r="28" />
          <circle cx="68" cy="32" r="28" />
          <circle cx="32" cy="68" r="28" />
          <circle cx="68" cy="68" r="28" />
        </svg>

        <div data-photo className={`${card} -rotate-[9deg]`}>
          <Image
            src="/people/me.png"
            alt="Close-up of Abdulquadri"
            fill
            sizes="(min-width: 640px) 600px, 320px"
            className="origin-[50%_75%] scale-[1.35] object-cover"
          />
        </div>
        <div data-photo className={`${card} rotate-[9deg]`}>
          <Image
            src="/people/me.png"
            alt="Abdulquadri in front of a wooden door"
            fill
            sizes="(min-width: 640px) 600px, 320px"
            className="scale-[1.07] object-cover"
          />
        </div>

        <span data-label className={`${label} -left-[2%] top-[4%] bg-bubble sm:-left-[12%] sm:top-[8%]`}>
          Building in public
        </span>
        <span
          data-label
          className={`${label} -top-[10%] right-[2%] bg-[#fb8c1e]`}
        >
          Learning new programming Languages
        </span>
        <span
          data-label
          className={`${label} -right-[2%] top-[22%] bg-bubble sm:-right-[12%]`}
        >
          Exploring new activities
        </span>
        <span
          data-label
          className={`${label} -bottom-[4%] left-[40%] bg-accent`}
        >
          Music Lover
        </span>
      </div>

      <p
        data-copy
        className={`${paragraph} mt-[calc(110*var(--u))] max-w-[max(360px,calc(880*var(--u)))]`}
      >
        We challenge how each other codes and designs. It’s not just about
        shipping projects, but learning to think more sharply and build faster.
      </p>
    </section>
  );
}
