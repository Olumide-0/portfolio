import AboutMe from "./components/AboutMe";
import Contact from "./components/Contact";
import Contribution from "./components/Contribution";
import Hero from "./components/Hero";
import HeroMotion from "./components/HeroMotion";
import ProjectShowcase from "./components/ProjectShowcase";
import TechStack from "./components/TechStack";

export default function Home() {
  return (
    <main>
      <HeroMotion>
        <Hero />
      </HeroMotion>
      <ProjectShowcase />
      <Contribution />
      <TechStack />
      <AboutMe />
      <Contact />
    </main>
  );
}
