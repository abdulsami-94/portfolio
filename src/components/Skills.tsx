import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      className="container-page section scroll-mt-16 border-t border-border"
    >
      <p className="eyebrow">Skills</p>
      <h2 className="mt-4 text-5xl md:text-7xl">{skills.heading}</h2>

      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {skills.groups.map((group) => (
          <div key={group.title}>
            <h3 className="text-2xl">{group.title}</h3>
            <p className="mt-2 text-sm text-muted">{group.description}</p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border px-3 py-1 text-sm transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}