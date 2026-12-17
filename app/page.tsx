import CommandPalette from "@/components/CommandPalette";
import Hero from "@/components/Hero";
import MetricsBar from "@/components/MetricsBar";
import About from "@/components/About";
import FeaturedProject from "@/components/FeaturedProject";
import OpenSource, { OpenContributions } from "@/components/OpenSource";
import Projects from "@/components/Projects";
import Recognition from "@/components/Recognition";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Currently from "@/components/Currently";
import Contact from "@/components/Contact";
import SectionNav from "@/components/SectionNav";
import ScrollProgress from "@/components/ScrollProgress";
import KeyboardNav from "@/components/KeyboardNav";
import ConsoleSignature from "@/components/ConsoleSignature";

export default function Home() {
  return (
    <main>
      <CommandPalette />
      <ScrollProgress />
      <SectionNav />
      <KeyboardNav />
      <ConsoleSignature />
      <Hero />
      <OpenSource />
      <MetricsBar />
      <FeaturedProject />
      <details id="more-work">
        <summary className="max-w-[1100px] mx-auto px-6 py-5 cursor-pointer font-mono text-sm text-[#a1a1aa]">
          More work and background
        </summary>
        <Projects />
        <OpenContributions />
        <Recognition />
        <Experience />
        <Skills />
        <Currently />
        <About />
      </details>
      <Contact />
    </main>
  );
}
