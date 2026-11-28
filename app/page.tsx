import HeroClient from "./components/HeroClient";
import About from "./components/About";
import Experience from "./components/Experience";
import BackgroundGlow from "./components/BackgroundGlow";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import HomeShell from "./components/HomeShell";
import Certificate from "./components/Certificate";

export default function Home() {
  return (
    <HomeShell>
      <main id="main-content" className="relative flex min-h-screen flex-col overflow-hidden bg-white pb-28">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-zinc-950 focus:shadow-lg"
        >
          Skip to content
        </a>
        <BackgroundGlow />
        <div className="relative">
          <HeroClient />
          <About />
          <Experience />
          <TechStack />
          <Projects />
          <Certificate />
          <Contact />
        </div>
      </main>
    </HomeShell>
  );
}
