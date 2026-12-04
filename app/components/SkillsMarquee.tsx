import { skills, type Skill } from "../data/skills";

function SkillList({ copy = false }: { copy?: boolean }) {
  return (
    // The trailing padding equals the gap, so the loop has no visible seam.
    <ul
      aria-hidden={copy || undefined}
      className={`flex shrink-0 gap-[20px] pr-[20px] lg:gap-[calc(11*var(--u))] lg:pr-[calc(11*var(--u))] ${
        copy
          ? "motion-reduce:hidden"
          : "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-[16px] lg:motion-reduce:px-[16px]"
      }`}
    >
      {skills.map((skill) => (
        <SkillTile key={skill.name} skill={skill} />
      ))}
    </ul>
  );
}

// Zustand has no logo in react-icons, so it uses its bear mascot as an emoji.
function SkillTile({ skill }: { skill: Skill }) {
  const { name, Icon, color = "text-black" } = skill;
  const iconSize = "size-[34px] lg:size-[calc(22*var(--u))]";

  return (
    <li className="flex size-[84px] md:size-[104px] shrink-0 flex-col items-center justify-center gap-[10px] rounded-[16px] bg-[#f5f2ef] px-[4px] lg:size-[calc(49*var(--u))] lg:gap-[calc(5*var(--u))] lg:rounded-[calc(7*var(--u))]">
      {Icon ? (
        <Icon aria-hidden="true" className={`${iconSize} ${color}`} />
      ) : (
        <span
          aria-hidden="true"
          className={`${iconSize} flex items-center justify-center text-[26px] md:text-[32px] leading-none lg:text-[calc(20*var(--u))]`}
        >
          🐻
        </span>
      )}
      <span className="font-card text-[11px] md:text-[13px] leading-tight lg:text-[calc(6.5*var(--u))]">
        {name}
      </span>
    </li>
  );
}

export default function SkillsMarquee() {
  return (
    // Hovering pauses the scroll. Reduced motion shows a still, wrapped list.
    <div role="region" aria-label="Skills" className="group w-full overflow-clip">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
        <SkillList />
        <SkillList copy />
      </div>
    </div>
  );
}
