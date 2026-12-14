"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// To add a project, add one entry here and put its screenshot in public/projects.
// Each entry in "links" becomes a button, so a project can have more than one.
const projects = [
  {
    title: "Africredit",
    category: "Small-business Loan App",
    links: [
      {
        label: "Download Android App",
        url: "https://github.com/Olumide-0/portfolio/releases/download/africredit-v1/africredit.apk",
      },
    ],
    image: "/projects/africredit.png",
    description: "A mobile loan app for small businesses in Nigeria, with identity checks, loan applications and repayments. Built with a cohort team using React Native and Expo.",
  },
  {
    title: "Lunexa",
    category: "Sportswear E-commerce Store",
    links: [{ label: "View Live Site", url: "https://lunexa-coral.vercel.app" }],
    image: "/projects/lunexa.png",
    description: "A full-stack sportswear store with search, filters, a wishlist, checkout and an admin dashboard.",
  },
  {
    title: "Digicon",
    category: "Gadget E-commerce Store",
    links: [{ label: "View Live Site", url: "https://digicon-lac.vercel.app" }],
    image: "/projects/digicon.png",
    description: "A gadget store with live search, cart, verified payments and a role-based admin panel.",
  },
  {
    title: "FreshMart",
    category: "Online Grocery Store",
    links: [{ label: "View Live Site", url: "https://freshmart-store-rho.vercel.app" }],
    image: "/projects/freshmart.png",
    description: "A grocery store with passwordless login, Paystack checkout and an admin dashboard.",
  },
  {
    title: "Nigeria Railway Commission (NRC)",
    category: "Rail Transport",
    links: [{ label: "View Live Site", url: "https://nrc-gray.vercel.app" }],
    image: "/projects/nrc.png",
    description: "Responsive rail transport pages with interactive components and API integration.",
  },
  {
    title: "BetaHouse",
    category: "Real Estate",
    links: [{ label: "View Live Site", url: "https://betahouse-nu.vercel.app" }],
    image: "/projects/betahouse.png",
    description: "A real estate site for browsing properties by location, type and number of bedrooms.",
  },
];

const count = projects.length;

// Card positions by distance from the front: 0 front, 1 side, 2 peeking behind.
const slots = [
  { x: 0, y: 0, rotation: 0, scale: 1 },
  { x: 32, y: 3, rotation: 6, scale: 0.96 },
  { x: 0, y: -21, rotation: 0, scale: 0.66 },
];

function cardPosition(index: number, progress: number) {
  // Signed distance around a loop, so there is always a card on both sides.
  const distance =
    gsap.utils.wrap(0, count, index - progress + count / 2) - count / 2;
  const depth = Math.min(Math.abs(distance), 2);
  const from = slots[Math.floor(depth)];
  const to = slots[Math.ceil(depth)];
  const mix = (a: number, b: number) =>
    gsap.utils.interpolate(a, b, depth % 1);
  const side = Math.sign(distance);

  return {
    // Clears pixel offsets GSAP may read back after a restart, which would
    // otherwise add to the percentages and scatter the cards.
    x: 0,
    y: 0,
    xPercent: side * mix(from.x, to.x),
    yPercent: mix(from.y, to.y),
    rotation: side * mix(from.rotation, to.rotation),
    scale: mix(from.scale, to.scale),
    zIndex: Math.round(100 - Math.abs(distance) * 10),
  };
}

export default function ProjectShowcase() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const state = useRef({ progress: 0 });
  const drag = useRef({
    pointer: -1,
    x: 0,
    y: 0,
    from: 0,
    active: false,
    moved: false,
  });
  const [active, setActive] = useState(0);
  const project = projects[active];

  // Only sideways input moves the cards. Up and down scrolling is left to the page.
  function render() {
    const { progress } = state.current;
    root.current!.querySelectorAll("[data-card]").forEach((card, i) => gsap.set(card, cardPosition(i, progress)));
    setActive(gsap.utils.wrap(0, count, Math.round(progress)));
  }

  // Positions run past either end, so the cards loop in both directions.
  function goTo(position: number) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(state.current, {
      progress: position,
      duration: reduced ? 0 : 0.7,
      ease: "power2.inOut",
      overwrite: true,
      onUpdate: render,
    });
  }

  // Brings a clicked card to the front by the shorter way round.
  function show(index: number) {
    const from = Math.round(state.current.progress);
    const half = Math.floor(count / 2);
    goTo(from + gsap.utils.wrap(0, count, index - from + half) - half);
  }

  useGSAP(
    () => {
      render();

      // Phones: each card sticks under the nav and the next one stacks on top,
      // while the covered cards shrink back.
      gsap.matchMedia().add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-item]");
        const top = (i: number) => 76 + i * 10;
        items.forEach((item, i) => gsap.set(item, { top: top(i), transformOrigin: "top center" }));
        items.slice(0, -1).forEach((item, i) =>
          gsap.to(item, {
            scale: 1 - (items.length - 1 - i) * 0.025,
            ease: "none",
            scrollTrigger: { trigger: items[i + 1], start: "top bottom", end: `top ${top(i + 1)}`, scrub: true },
          }),
        );
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-detail]",
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.08 },
        );
      });
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  );

  // Sideways scrolling (trackpad swipe or Shift + wheel) works like a slider:
  // swipe left for the next project, right for the previous one.
  useGSAP(
    () => {
      const section = root.current!;
      let travelled = 0;
      let stepped = false;
      let idle: ReturnType<typeof setTimeout>;

      const onWheel = (e: WheelEvent) => {
        const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
        if (!e.shiftKey && Math.abs(dx) <= Math.abs(e.deltaY)) return;
        e.preventDefault(); // Also stops the browser's swipe-back gesture.

        // One project per swipe, however long its momentum lasts.
        clearTimeout(idle);
        idle = setTimeout(() => {
          travelled = 0;
          stepped = false;
        }, 200);
        travelled += dx;
        if (stepped || Math.abs(travelled) < 30) return;
        stepped = true;
        goTo(Math.round(state.current.progress) + Math.sign(travelled));
      };

      section.addEventListener("wheel", onWheel, { passive: false });
      return () => {
        clearTimeout(idle);
        section.removeEventListener("wheel", onWheel);
      };
    },
    { scope: root },
  );

  // Heading and intro slide up line by line from behind a mask.
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create("[data-reveal]", {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 110,
              duration: 0.9,
              ease: "power4.out",
              stagger: 0.12,
              scrollTrigger: {
                trigger: root.current,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }),
        });
      });
    },
    { scope: root },
  );

  function onPointerDown(e: React.PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    drag.current = {
      pointer: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      from: Math.round(state.current.progress),
      active: false,
      moved: false,
    };
  }

  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    if (e.pointerId !== d.pointer) return;
    const dx = e.clientX - d.x;

    if (!d.active) {
      // Wait for a clearly sideways move, leaving vertical swipes to the page.
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
      d.active = d.moved = true;
      gsap.killTweensOf(state.current);
      stage.current!.setPointerCapture(e.pointerId);
    }

    const offset = gsap.utils.clamp(-1, 1, -dx / stage.current!.offsetWidth);
    state.current.progress = d.from + offset;
    render();
  }

  function onPointerEnd(e: React.PointerEvent) {
    const d = drag.current;
    if (e.pointerId !== d.pointer) return;
    d.pointer = -1;
    if (!d.active) return;
    d.active = false;

    const dx = e.clientX - d.x;
    const step = e.type === "pointerup" && Math.abs(dx) > 40 ? -Math.sign(dx) : 0;
    goTo(d.from + step);
  }

  return (
    <section
      ref={root}
      id="work"
      aria-labelledby="work-heading"
      className="flex flex-col items-center overflow-x-clip md:overflow-hidden md:max-lg:px-[24px] pb-[40px] pt-[64px] lg:h-svh lg:pb-0 lg:pt-[88px] bg-frame text-center text-black [--u:min(1px,calc(0.1svh-0.076px),0.093vw)] md:max-lg:[--u:min(1px,calc(0.1svh-0.076px),0.062vw)] lg:[--u:min(1px,calc(0.1svh-0.076px),0.054vw)]"
    >
      <h2
        id="work-heading"
        data-reveal
        className="px-4 font-display text-[max(22px,calc(58*var(--u)))] font-extrabold leading-tight"
      >
        My Completed Projects
      </h2>
      <p
        data-reveal
        className="mt-[calc(10*var(--u))] max-w-[max(340px,calc(900*var(--u)))] px-4 font-display text-[max(12px,calc(21*var(--u)))] leading-[1.3]"
      >
        A few projects that helped me grow as a developer — learning how to think
        in components, write cleaner code, and ship experiences that actually
        work.
      </p>

      <div
        ref={stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          goTo(Math.round(state.current.progress) + (e.key === "ArrowRight" ? 1 : -1));
        }}
        onClickCapture={(e) => {
          // A mouse or touch drag must not count as a click (detail 0 = keyboard).
          if (drag.current.moved && e.detail !== 0) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="relative isolate mt-[calc(88*var(--u))] h-[calc(550*var(--u))] w-[calc(860*var(--u))] shrink-0 cursor-grab touch-pan-y select-none active:cursor-grabbing max-md:hidden"
      >
        {projects.map((item, i) => (
          <button
            key={item.title}
            data-card
            type="button"
            onClick={() => (i === active ? goTo(Math.round(state.current.progress) + 1) : show(i))}
            aria-label={
              i === active ? `${item.title}: show next project` : `Show ${item.title}`
            }
            aria-current={i === active}
            className="absolute inset-0 cursor-[inherit] overflow-hidden rounded-[calc(36*var(--u))] border-[length:calc(12*var(--u))] border-[#f8f6f5] bg-white outline-offset-4 focus-visible:outline-3 focus-visible:outline-black"
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 640px) 860px, 90vw"
              draggable={false}
              className="object-cover object-top"
            />
          </button>
        ))}

        <p
          aria-live="polite"
          className="pointer-events-none absolute bottom-0 left-1/2 z-[200] -translate-x-1/2 translate-y-1/2"
        >
          <span
            data-detail
            className="block whitespace-nowrap rounded-[calc(24*var(--u))] rounded-bl-none bg-black px-[max(12px,calc(14*var(--u)))] py-[max(6px,calc(10*var(--u)))] text-[max(12px,calc(20*var(--u)))] text-white"
          >
            {project.category}
          </span>
        </p>
      </div>

      <h3
        data-detail
        className="mt-[max(28px,calc(48*var(--u)))] px-4 font-display text-[max(15px,calc(26*var(--u)))] font-semibold max-md:hidden"
      >
        {project.title}
      </h3>
      <div
        data-detail
        className="mt-[calc(14*var(--u))] flex shrink-0 flex-wrap justify-center gap-[max(8px,calc(12*var(--u)))] max-md:hidden"
      >
        {project.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#cdff1f]/60 px-[max(16px,calc(28*var(--u)))] py-[max(8px,calc(10*var(--u)))] text-[max(13px,calc(21*var(--u)))] font-semibold text-black transition-transform hover:-translate-y-0.5"
          >
            {link.label}
          </a>
        ))}
      </div>

      <ul className="mt-[24px] flex w-full max-w-[440px] flex-col gap-[24px] px-[16px] text-left font-display md:hidden">
        {projects.map((item) => (
          <li key={item.title} data-item className="rounded-[18px] bg-white p-[12px] shadow-[0_-4px_18px_rgba(0,0,0,0.08)] motion-safe:sticky">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#fde4b8]">
              <Image src={item.image} alt={`${item.title} home page`} fill sizes="(max-width: 767px) 90vw, 1px" className="object-cover object-top" />
            </div>
            <h3 className="mt-[12px] text-[15px] font-semibold leading-tight">{item.title}</h3>
            <p className="mt-[4px] text-[11px] text-[#777]">{item.category}</p>
            <p className="mt-[6px] text-[12px] leading-[1.45] text-[#444]">{item.description}</p>
            <div className="mt-[12px] flex flex-wrap gap-[8px]">
              {item.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label}: ${item.title}`}
                  className="inline-block rounded-full bg-black px-[14px] py-[8px] text-[11px] text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
