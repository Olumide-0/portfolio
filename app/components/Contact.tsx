"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

const FORM_URL = "https://formspree.io/f/mgvpzypd";

// X and Instagram have no address yet, so they show without a link.
const socials = [
  { label: "GitHub", Icon: FaGithub, href: "https://github.com/Olumide-0?tab=repositories" },
  { label: "LinkedIn", Icon: FaLinkedinIn, href: "https://www.linkedin.com/in/abdulquadri-ogunlana-167b18278/" },
  { label: "X", Icon: FaXTwitter },
  { label: "Instagram", Icon: FaInstagram },
];

const empty = { name: "", email: "", message: "" };
type Field = keyof typeof empty;

// From md up, sizes are mockup pixels times --u, so the design scales with the screen.
const input =
  "w-full border-b border-white bg-transparent pb-[10px] pt-[6px] text-[13px] md:text-[15px] text-white placeholder-white [color-scheme:dark] focus:border-lime focus:outline-none lg:pb-[calc(8*var(--u))] lg:pt-[calc(2*var(--u))] lg:text-[calc(10*var(--u))]";
const circle =
  "grid size-[40px] place-items-center rounded-full border border-white/80 text-[19px] lg:size-[calc(23*var(--u))] lg:text-[calc(12*var(--u))]";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    if (status !== "success" && status !== "error") return;
    const timer = setTimeout(() => setStatus("idle"), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // The lines draw across, then "Scroll back" drops in. Replays on every visit.
        const timeline = gsap
          .timeline({ paused: true })
          .from("[data-line]", { scaleX: 0, transformOrigin: "left center", duration: 1.5, ease: "power2.inOut" })
          .from("[data-back]", { autoAlpha: 0, y: -20, duration: 0.8, ease: "power2.out" }, "-=1");

        ScrollTrigger.create({
          trigger: root.current,
          start: "top 80%",
          onEnter: () => timeline.restart(),
          onEnterBack: () => timeline.restart(),
        });
      });
    },
    { scope: root },
  );

  function change(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    const found: Partial<Record<Field, string>> = {};
    if (!form.name.trim()) found.name = "Name is required";
    if (!form.email.trim()) found.email = "Email is required";
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) found.email = "Invalid email address";
    if (!form.message.trim()) found.message = "Message is required";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      setForm(empty);
      setStatus("success");
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  }

  function scrollBack() {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(window, { scrollTo: 0, duration: instant ? 0 : 1.2, ease: "power2.inOut" });
  }

  // Shared by the three fields.
  const field = (name: Field, label: string) => ({
    id: `contact-${name}`,
    name,
    placeholder: label,
    "aria-label": label,
    "aria-invalid": Boolean(errors[name]),
    value: form[name],
    onChange: change,
  });
  const error = (name: Field) =>
    errors[name] && <span className="mt-[6px] block text-[13px] text-red-400">{errors[name]}</span>;

  return (
    <section ref={root} id="contact" className="bg-frame px-[20px] py-[16px] [--u:min(100vw/790,1.9px)] lg:py-[calc(18*var(--u))]">
      <div className="mx-auto rounded-[24px] bg-black px-[20px] py-[28px] text-white lg:w-[calc(660*var(--u))] lg:rounded-[calc(18*var(--u))] lg:px-[calc(25*var(--u))] lg:pb-[calc(20*var(--u))] lg:pt-[calc(24*var(--u))]">
        <div className="flex flex-col-reverse items-start gap-[24px] sm:flex-row sm:justify-between">
          <div>
            <h2 className="font-hero text-[clamp(32px,10vw,64px)] font-black leading-none [font-variation-settings:'opsz'_24] lg:text-[calc(66*var(--u))]">
              Con<span className="text-[#808080]">tact me</span>
            </h2>
            <p className="mt-[12px] font-display text-[13px] md:text-[17px] lg:mt-[calc(8*var(--u))] lg:text-[calc(17*var(--u))]">
              Love my work? Let’s build cool, functional stuff!!!
            </p>
          </div>

          <button type="button" onClick={scrollBack} className="cursor-pointer self-end text-center sm:self-start">
            <span data-back className="block whitespace-nowrap font-hero text-[18px] font-bold lg:text-[calc(17*var(--u))]">
              Scroll back
            </span>
            <svg data-line aria-hidden="true" viewBox="0 0 66 8" className="mx-auto mt-[2px] w-[80px] text-lime lg:w-[calc(66*var(--u))]" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M1 1.500L62 3M1 6.500h64" />
            </svg>
          </button>
        </div>

        <form noValidate onSubmit={submit} className="mt-[48px] font-display lg:mt-[calc(72*var(--u))]">
          <div className="grid gap-[28px] md:grid-cols-2 lg:gap-x-[calc(10*var(--u))] lg:pr-[calc(5*var(--u))]">
            <div>
              <input type="text" autoComplete="name" className={input} {...field("name", "Name")} />
              {error("name")}
            </div>
            <div>
              <input type="email" autoComplete="email" className={input} {...field("email", "Email")} />
              {error("email")}
            </div>
          </div>

          <div className="mt-[28px] lg:mt-[calc(42*var(--u))]">
            <textarea rows={1} className={`${input} block resize-none [field-sizing:content]`} {...field("message", "Message")} />
            {error("message")}
          </div>

          <div className="mt-[28px] flex justify-end lg:mt-[calc(28*var(--u))]">
            <button
              type="submit"
              disabled={status === "sending"}
              className="cursor-pointer rounded-full bg-lime px-[20px] py-[12px] font-ui text-[13px] font-bold text-black transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 lg:px-[calc(8*var(--u))] lg:py-[calc(7*var(--u))] lg:text-[calc(9*var(--u))]"
            >
              {status === "sending" ? "Sending..." : "Submit Deets"}
            </button>
          </div>

          <p role="status" className="text-center text-[14px] font-medium">
            {status === "success" && <span className="text-lime">Message sent! I’ll get back to you soon.</span>}
            {status === "error" && <span className="text-red-400">Failed to send message. Please try again.</span>}
          </p>
        </form>

        <ul className="mt-[24px] flex gap-[12px] lg:mt-[calc(16*var(--u))] lg:gap-[calc(6*var(--u))]">
          {socials.map(({ label, Icon, href }) => (
            <li key={label}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${circle} transition-colors hover:bg-white hover:text-black`}>
                  <Icon aria-hidden="true" />
                </a>
              ) : (
                <span role="img" aria-label={`${label} (coming soon)`} title="Coming soon" className={circle}>
                  <Icon aria-hidden="true" />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
