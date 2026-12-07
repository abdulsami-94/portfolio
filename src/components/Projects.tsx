import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      className="container-page section scroll-mt-16 border-t border-border"
    >
      <p className="eyebrow">Projects</p>
      <h2 className="mt-4 text-4xl md:text-5xl">Selected work</h2>

      <div className="mt-12 space-y-24">
        {projects.map((project) => (
          <article key={project.name}>
            <h3 className="text-5xl md:text-7xl">{project.name}</h3>
            <p className="mt-3 text-lg text-muted">{project.tagline}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Source code
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <div
                  key={shot.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
              <div>
                <p className="eyebrow">Overview</p>
              </div>
              <div className="space-y-6 text-lg text-muted">
                <p>{project.description}</p>
                <p>{project.problem}</p>
              </div>

              <div>
                <p className="eyebrow">Features</p>
              </div>
              <ul className="space-y-2 text-lg">
                {project.features.map((feature) => (
                  <li key={feature} className="border-b border-border pb-2">
                    {feature}
                  </li>
                ))}
              </ul>

              <div>
                <p className="eyebrow">Built with</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border px-3 py-1 text-sm"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div>
                <p className="eyebrow">Challenge</p>
              </div>
              <div className="card space-y-3">
                <p className="text-lg">{project.challenge.problem}</p>
                <p className="text-muted">{project.challenge.solution}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}