"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// `position` places each card around the heading on wide screens.
const contributions = [
  {
    title: "From design handoff to deployment",
    text: "I translate requirements into clean, functional code, shipping components and features that integrate smoothly with existing systems.",
    position: "lg:left-[calc(29*var(--u))] lg:top-[calc(136*var(--u))]",
  },
  {
    title: "I write code teams can work with",
    text: "I prioritize readable code, reusable components and clear patterns, so the team can move fast without building up technical debt.",
    position: "lg:right-[calc(22*var(--u))] lg:top-[calc(37*var(--u))]",
  },
  {
    title: "I think beyond the code",
    text: "I consider performance, accessibility and user experience in every decision, and communicate clearly with designers, product managers and developers.",
    position: "lg:left-[calc(288*var(--u))] lg:top-[calc(306*var(--u))]",
  },
];

export default function Contribution() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-reveal]", {
          y: 40,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.18,
          scrollTrigger: {
            trigger: root.current,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: root },
  );

  return (
    // --u is one mockup pixel: the layout is 760 wide by about 480 tall.
    <section id="contribution"
      ref={root}
      className="bg-frame px-[20px] py-[64px] text-[#1c1c1c] [--u:min((100vw-20px)/760,100svh/490,2.2px)] lg:px-0 lg:py-0"
    >
      <div className="mx-auto flex flex-col items-center gap-[20px] md:max-lg:grid md:max-lg:max-w-[780px] md:max-lg:grid-cols-2 md:max-lg:items-stretch lg:relative lg:block lg:h-[calc(482*var(--u))] lg:w-[calc(760*var(--u))]">
        <div
          data-reveal
          className="mb-[12px] text-center md:max-lg:col-span-2 lg:absolute lg:left-[calc(230*var(--u))] lg:top-[calc(170*var(--u))] lg:mb-0 lg:w-[calc(300*var(--u))]"
        >
          <h2 className="font-card text-[23px] md:text-[34px] leading-[1.15] lg:text-[calc(18*var(--u))]">
            How I contribute to
            <br />
            every team I join
          </h2>
          <p className="mx-auto mt-[12px] max-w-[420px] text-[13px] md:text-[16px] leading-[1.45] text-[#444] lg:mt-[calc(8*var(--u))] lg:max-w-[calc(280*var(--u))] lg:text-[calc(9.5*var(--u))]">
            Turning designs into working features, keeping codebases clean and
            making sure what we build works for users.
          </p>
        </div>

        <ol className="contents">
          {contributions.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              className={`w-full max-w-[440px] list-none md:max-lg:max-w-none md:max-lg:last:col-span-2 md:max-lg:last:w-[calc(50%-10px)] md:max-lg:last:justify-self-center rounded-[20px] bg-white p-[24px] lg:absolute lg:w-[calc(185*var(--u))] lg:rounded-[calc(10*var(--u))] lg:p-[calc(10*var(--u))] ${item.position}`}
            >
              <span
                aria-hidden="true"
                className="flex size-[48px] items-center justify-center rounded-[10px] bg-[#cdff1f] text-[15px] md:text-[18px] font-bold lg:size-[calc(24*var(--u))] lg:rounded-[calc(5*var(--u))] lg:text-[calc(11*var(--u))]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-[16px] text-balance font-card text-[16px] md:text-[20px] leading-[1.25] lg:mt-[calc(10*var(--u))] lg:text-[calc(11*var(--u))]">
                {item.title}
              </h3>
              <p className="mt-[10px] text-[13px] md:text-[16px] leading-[1.5] text-[#666] lg:mt-[calc(6*var(--u))] lg:text-[calc(8*var(--u))]">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
