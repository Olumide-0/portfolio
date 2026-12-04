import type { IconType } from "react-icons";
import { FaCss3Alt, FaHtml5 } from "react-icons/fa6";
import {
  SiCloudinary,
  SiExpo,
  SiExpress,
  SiGit,
  SiGithub,
  SiGreensock,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRender,
  SiSass,
  SiStyledcomponents,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";

export type Skill = {
  name: string;
  /** Leave out when there is no logo: the name shows as a text badge. */
  Icon?: IconType;
  /** Tailwind text colour class. Defaults to white. */
  color?: string;
};

export const skills: Skill[] = [
  { name: "GSAP", Icon: SiGreensock, color: "text-[#5fbf2a]" },
  { name: "JavaScript", Icon: SiJavascript, color: "text-[#f7df1e]" },
  { name: "TypeScript", Icon: SiTypescript, color: "text-[#3178c6]" },
  { name: "HTML5", Icon: FaHtml5, color: "text-[#e34f26]" },
  { name: "CSS3", Icon: FaCss3Alt, color: "text-[#1572b6]" },
  { name: "Sass/SCSS", Icon: SiSass, color: "text-[#cc6699]" },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React", Icon: SiReact, color: "text-[#61dafb]" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "text-[#38bdf8]" },
  { name: "Styled Components", Icon: SiStyledcomponents, color: "text-[#db7093]" },
  { name: "React Native", Icon: SiReact, color: "text-[#61dafb]" },
  { name: "Expo", Icon: SiExpo },
  { name: "Zustand" },
  { name: "React Query", Icon: SiReactquery, color: "text-[#ff4154]" },
  { name: "React Hook Form", Icon: SiReacthookform, color: "text-[#ec5990]" },
  { name: "Zod", Icon: SiZod, color: "text-[#408aff]" },
  { name: "Node.js", Icon: SiNodedotjs, color: "text-[#5fa04e]" },
  { name: "Express", Icon: SiExpress },
  { name: "MongoDB", Icon: SiMongodb, color: "text-[#47a248]" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "text-[#699ece]" },
  { name: "Git", Icon: SiGit, color: "text-[#f05032]" },
  { name: "GitHub", Icon: SiGithub },
  { name: "Vercel", Icon: SiVercel },
  { name: "Render", Icon: SiRender },
  { name: "Cloudinary", Icon: SiCloudinary, color: "text-[#5b6cff]" },
];
