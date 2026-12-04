import SkillsMarquee from "./SkillsMarquee";

// The list of skills lives in app/data/skills.ts.
export default function TechStack() {
  return (
    // --u is one mockup pixel: the design is 646 wide.
    <section id="skills" className="bg-frame pb-[64px] pt-[28px] text-center text-[#111] [--u:min((100vw-20px)/646,2.1px)] lg:pb-[calc(55*var(--u))] lg:pt-[calc(18*var(--u))]">
      <h2 className="px-[16px] font-card text-[24px] md:text-[34px] leading-tight lg:text-[calc(19*var(--u))]">
        My Tech Stack
      </h2>
      <p className="mt-[8px] px-[16px] text-[13px] md:text-[16px] text-[#555] lg:mt-[calc(6*var(--u))] lg:text-[calc(10*var(--u))]">
        Technologies I’ve mastered and continue to refine in every project.
      </p>

      <div className="mx-auto mt-[32px] w-[calc(100%-32px)] lg:mt-[calc(19*var(--u))] lg:max-w-[calc(100%-32px)] lg:w-[calc(800*min((100vw-20px)/760,100svh/490,2.2px))]">
        <SkillsMarquee />
      </div>
    </section>
  );
}
