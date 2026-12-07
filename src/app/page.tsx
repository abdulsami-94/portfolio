import { navLinks } from "../data/portfolio";

export default function Home() {
  return (
    <main>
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