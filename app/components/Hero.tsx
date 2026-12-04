import CopyEmail from "./CopyEmail";
import Nav from "./Nav";
import { BOOKING_URL, CV_URL } from "../data/links";

// From md up, sizes are mockup pixels times --u, so the design scales with the screen.
const button =
  "flex h-[42px] items-center justify-center gap-[8px] rounded-[16px] border-2 px-[14px] font-ui text-[12px] font-bold text-black transition-transform hover:-translate-y-0.5 lg:h-[calc(37*var(--u))] lg:gap-[calc(8*var(--u))] lg:rounded-[calc(15*var(--u))] lg:px-[calc(7*var(--u))] lg:text-[calc(11*var(--u))]";
const icon = "size-[18px] shrink-0 lg:size-[calc(17*var(--u))]";

export default function Hero() {
  return (
    <section
      id="top"
      className="flex flex-col lg:min-h-[78svh] px-[14px] pb-0 pt-[68px] text-center text-black [--u:min(100vw/958,100svh/476,2px)] lg:pb-0 lg:pt-[calc(60*var(--u))]"
    >
      <Nav />

      <div data-copy className="my-auto flex flex-col items-center pb-[8px] pt-[32px] lg:py-[calc(24*var(--u))]">
        <p data-intro className="font-hero text-[13px] font-light md:text-[17px] text-[#333] lg:text-[calc(15*var(--u))]">
          &lt; Hello World, I’m /&gt;
        </p>

        <h1 className="mt-[16px] font-hero text-[clamp(20px,6.4vw,28px)] font-light leading-[1.36] md:text-[40px] lg:mt-[calc(14*var(--u))] lg:text-[calc(30*var(--u))] lg:leading-[calc(39.5*var(--u))]">
          <span data-intro className="block font-black">
            I’m Abdulquadri,
          </span>
          <span data-intro className="block">
            <strong className="font-black">a</strong> &lt;front-end Developer/&gt;
          </span>
          <span data-intro className="block">
            <strong className="font-black">who love’s Building</strong>{" "}
            <span className="whitespace-nowrap">the Most!</span>
          </span>
        </h1>

        <p
          data-intro
          className="mt-[18px] max-w-[420px] font-ui text-[13px] md:max-w-[580px] md:text-[17px] leading-[1.4] text-[#666] lg:mt-[calc(18*var(--u))] lg:max-w-none lg:text-[calc(15*var(--u))]"
        >
          I build fast, accessible web experiences with modern tools like React, TypeScript,{" "}
          <br className="max-lg:hidden" />
          and also focus on what matters most “<strong className="italic">the user</strong>”
        </p>

        <div
          data-intro
          className="mt-[24px] flex w-full max-w-[320px] flex-col gap-[12px] md:max-lg:grid md:max-lg:max-w-[520px] md:max-lg:grid-cols-2 md:max-lg:[&>*:last-child]:col-span-2 md:max-lg:[&>*:last-child]:w-[calc(50%-6px)] md:max-lg:[&>*:last-child]:justify-self-center lg:mt-[calc(22*var(--u))] lg:w-auto lg:max-w-none lg:flex-row"
        >
          <a href={BOOKING_URL} className={`${button} border-white bg-lime`}>
            <svg aria-hidden="true" viewBox="0 0 24 20" className={icon}>
              <path fill="#00832d" d="M13 10l4 4.6V5.4z" />
              <path fill="#0066da" d="M0 14v4.5C0 19.3.7 20 1.5 20H6l1-3.4L6 14l-3-1z" />
              <path fill="#e94235" d="M6 0L0 6l3 1 3-1 1-3z" />
              <path fill="#2684fc" d="M6 6H0v8h6z" />
              <path fill="#00ac47" d="M22.8 1.5L17 6.2v8l5.8 4.7c.5.4 1.2 0 1.2-.7V2.200c0-.7-.7-1.100-1.2-.7zM13 10v4H6v6h9.500c.8 0 1.500-.7 1.500-1.500v-4.100z" />
              <path fill="#ffba00" d="M15.500 0H6v6h7v4l4-3.200V1.500C17 .7 16.3 0 15.500 0z" />
            </svg>
            Book a quick meet with me
          </a>

          <a href={CV_URL} className={`${button} border-white bg-lime`}>
            <svg aria-hidden="true" viewBox="0 0 16 20" className={icon}>
              <path fill="#4285f4" d="M2 0h8l6 6v12a2 2 0 01-2 2H2a2 2 0 01-2-2V2a2 2 0 012-2z" />
              <path fill="#a1c2fa" d="M10 0l6 6h-6z" />
              <path stroke="#fff" strokeWidth="1.4" d="M4 10h8M4 13h8M4 16h5.500" />
            </svg>
            Read my C.V
          </a>

          <CopyEmail
            label="Copy my email"
            icon={false}
            leading={
              <svg aria-hidden="true" viewBox="0 0 24 18" className={icon}>
                <path fill="#4285f4" d="M0 16.500V3l5.500 4v11h-4C.7 18 0 17.3 0 16.500z" />
                <path fill="#34a853" d="M18.500 18V7L24 3v13.500c0 .8-.7 1.500-1.500 1.500z" />
                <path fill="#fbbc04" d="M18.500 1.500L21 .1c1.300-.5 3 .4 3 1.900v1l-5.500 4z" />
                <path fill="#ea4335" d="M5.500 7V1.500L12 6.400l6.500-4.900V7L12 11.900z" />
                <path fill="#c5221f" d="M0 3V2C0 .5 1.700-.4 3 .1l2.500 1.400V7z" />
              </svg>
            }
            className={`${button} border-lime bg-white`}
          />

        </div>
      </div>
    </section>
  );
}
