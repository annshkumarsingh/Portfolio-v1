import Hero from "@/sections/Hero";
import Highlights from "@/sections/Highlights";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import Skills from "@/sections/Skills";
import Playground from "@/sections/Playground";
import About from "@/sections/About";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Highlights />
      <Projects />
      <Experience />
      <Skills />
      <Playground />
      <About />
      <Contact />
    </main>
  );
}
