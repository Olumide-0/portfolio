"use client";

import { useState } from "react";
import Image from "next/image";
import { NAV_LINKS } from "../data/links";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      data-intro
      aria-label="Main"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      className="fixed inset-x-[14px] top-[12px] z-50 mx-auto flex items-center justify-between rounded-[22px] bg-black py-[6px] pl-[12px] pr-[8px] text-white md:max-lg:w-[600px] lg:w-[calc(662*var(--u))] lg:rounded-[calc(22*var(--u))] lg:py-[calc(6*var(--u))] lg:pl-[calc(12*var(--u))] lg:pr-[calc(8*var(--u))]"
    >
      <a href="#top" className="flex items-center gap-[8px] lg:gap-[calc(6*var(--u))]">
        <Image
          src="/me.png"
          alt=""
          width={928}
          height={1358}
          sizes="80px"
          className="size-[34px] rounded-[9px] object-cover object-bottom lg:size-[calc(31*var(--u))] lg:rounded-[calc(8*var(--u))]"
        />
        <span className="font-hero text-[16px] lg:text-[calc(16*var(--u))]">
          Abdul<span className="text-lime">Quadri</span>
        </span>
      </a>

      <div className="flex items-center gap-[8px]">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-[32px] cursor-pointer place-items-center rounded-full bg-white text-black lg:size-[calc(24*var(--u))]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[60%]" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M5 9h14M5 15h14"} />
          </svg>
        </button>

        <a
          href="#about"
          aria-label="Hear from Abdulquadri"
          className="flex h-[36px] items-center gap-[6px] rounded-[12px] border-2 border-[#8f8f8f] bg-lime px-[10px] font-ui text-[11px] font-bold text-black transition-transform hover:-translate-y-0.5 lg:h-[calc(34*var(--u))] lg:rounded-[calc(13*var(--u))] lg:px-[calc(8*var(--u))] lg:text-[calc(11*var(--u))]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[1.6em] text-[#6a5cf0]" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" />
          </svg>
          <span className="max-[400px]:hidden">Hear from Abdulquadri</span>
        </a>
      </div>

      {open && (
        <ul
          id="site-menu"
          className="absolute right-0 top-[calc(100%+8px)] min-w-[200px] rounded-[18px] bg-black p-[8px] text-left font-ui text-[14px]"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-[12px] px-[14px] py-[9px] hover:bg-white/10"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
