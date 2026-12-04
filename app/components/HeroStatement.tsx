"use client";

import { useEffect, useRef, useState } from "react";
import SkillsMarquee from "./SkillsMarquee";

/** True once the element has scrolled into view. */
function useInView<T extends Element>(threshold: number) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

const heavy = "font-heavy";
const regular = "font-sans-system font-normal";
const serif = "font-quote italic";

export default function HeroStatement() {
  const [ref, inView] = useInView<HTMLHeadingElement>(0.4);

  const line = `block transition duration-700 ease-out motion-reduce:transition-none ${
    inView
      ? "translate-y-0 opacity-100"
      : "translate-y-[24px] opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
  }`;

  return (
    <section className="flex w-full flex-col items-center overflow-hidden bg-black pb-[48px] pt-[48px] text-center text-white sm:pb-[64px] sm:pt-[72px]">
      <h2
        ref={ref}
        className="px-[16px] whitespace-nowrap text-[clamp(0.7rem,3.4vw,2.75rem)] leading-[1.4]"
      >
        <span className={line}>
          <span className={heavy}>I&apos;m part of a</span>{" "}
          <span className={serif}>new wave</span> <span className={heavy}>of</span>{" "}
          <span className={regular}>front-end</span>{" "}
          <span className={heavy}>developers</span>
        </span>

        <span className={`${line} delay-150`}>
          <span className={regular}>who mix</span>{" "}
          <span className="relative inline-block">
            <span className={`relative ${serif}`}>logic, curiosity,</span>
            {/* Sized in em, so the ring follows the word at every font size. */}
            <svg
              aria-hidden="true"
              viewBox="0 0 480 100"
              fill="none"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[1.8em] w-[8.6em] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-2"
            >
              <path
                d="M150 12C260 -1 470 8 473 47S360 97 238 95 6 83 7 52 90 8 262 7"
                pathLength={1}
                stroke="#F0A000"
                strokeLinecap="round"
                className={`[stroke-dasharray:1] [stroke-width:6px] transition-[stroke-dashoffset,opacity] delay-500 duration-[1400ms] ease-in-out motion-reduce:transition-none motion-reduce:[stroke-dashoffset:0] motion-reduce:opacity-100 sm:[stroke-width:3.5px] ${
                  inView
                    ? "opacity-100 [stroke-dashoffset:0]"
                    : "opacity-0 [stroke-dashoffset:1]"
                }`}
              />
            </svg>
          </span>{" "}
          <span className={regular}>and</span>{" "}
          <span className={heavy}>creativity.</span>
        </span>

        <span className={`${line} delay-300`}>
          <span className={serif}>not to brag!</span>
        </span>
      </h2>

      <div className="mt-[40px] w-full sm:mt-[56px]">
        <SkillsMarquee />
      </div>
    </section>
  );
}
