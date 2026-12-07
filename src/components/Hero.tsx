import { ArrowUpRight, Download } from "lucide-react";
import { hero, resumeHref, socialLinks } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="container-page section pt-20 md:pt-32">
      <p className="eyebrow">{hero.eyebrow}</p>

      <h1 className="mt-6 text-6xl sm:text-7xl md:text-9xl">
        {hero.headline}
      </h1>

      <p className="mt-8 max-w-xl text-lg text-muted md:text-xl">
        {hero.intro}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href="#projects" className="btn-primary">
          View projects
        </a>
        <a href={resumeHref} download className="btn-secondary">
          <Download className="h-4 w-4" aria-hidden="true" />
          Resume
        </a>
      </div>

      <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2">
        {socialLinks.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              className="link inline-flex items-center gap-1 text-sm"
              {...(social.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {social.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}