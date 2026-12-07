import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import { navLinks } from "../data/portfolio";

const built = ["#about", "#skills", "#projects"];

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />

      {navLinks.map((link) => (
        <section
          key={link.href}
          id={link.href.slice(1)}
          className="container-page section min-h-[60vh] scroll-mt-16 border-b border-border"
        >
          <p className="eyebrow">Placeholder</p>
          <h2 className="mt-4 text-5xl md:text-7xl">{link.label}</h2>
        </section>
      ))}
    </main>
  );
}