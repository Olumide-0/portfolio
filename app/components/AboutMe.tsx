"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const paragraph = "mt-[10px] text-[13px] leading-[1.55] md:text-[16px] lg:text-[17px]";

export default function AboutMe() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-reveal]", {
          y: 40,
          autoAlpha: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="bg-frame px-[14px] pb-[64px] pt-[24px] text-black">
      <h2 data-reveal className="text-center font-heavy text-[clamp(28px,5vw,60px)] leading-tight">
        About Me
      </h2>

      <div data-reveal className="mx-auto mt-[28px] max-w-[864px] rounded-[28px] bg-[#f6f4f1] p-[14px] sm:mt-[44px] sm:rounded-[40px] sm:p-[30px]">
        <div className="rounded-[22px] bg-white px-[20px] py-[32px] font-[Arial,Helvetica,sans-serif] sm:rounded-[36px] sm:px-[30px] sm:py-[56px]">
          <h3 className="text-[18px] font-bold leading-tight md:text-[26px] lg:text-[30px]">
            I turn ideas into working products
          </h3>
          <p className={paragraph}>
            I partner with forward-thinking teams to build front-end solutions that balance technical excellence
            with business impact, using React, Next.js, React Native and Tailwind CSS. Whether it’s optimizing Core
            Web Vitals, architecting component libraries or shipping pixel-perfect interfaces, I deliver code that
            scales.
          </p>
          <p className={paragraph}>
            I’m Abdulquadri Ogunlana, a frontend developer based in Lagos, Nigeria. I build responsive web and
            mobile applications, and I enjoy turning UI designs into clean, fast interfaces that people actually
            want to use.
          </p>
          <p className={paragraph}>
            I’m currently a Frontend Developer at Escorp &amp; Company. Before that, I was a JavaScript Full-Stack
            Developer Intern at TechStudio Academy, where I developed and deployed web applications and learned
            through code reviews and pair programming.
          </p>
          <p className={paragraph}>
            I also build full-stack projects, including e-commerce stores with Next.js, MongoDB or PostgreSQL,
            authentication and Paystack checkout. Before moving into development, I studied accounting at Bowen
            University, which helps me think systematically and understand business needs as well as code.
          </p>
          <p className={paragraph}>
            Technologies I use: React, Next.js, TypeScript, Tailwind CSS, Zustand, Node.js, MongoDB.
          </p>
        </div>
      </div>
    </section>
  );
}
