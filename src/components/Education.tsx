import { education } from "../data/portfolio";

export default function Education() {
  const { degree, college, university, universityUrl, period, semesters } = education;

  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="font-serif text-5xl md:text-7xl">Education</h2>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h3 className="text-xl font-medium">{degree}</h3>
          <p className="mt-2 opacity-80">{college}</p>
          <p className="mt-1 opacity-80">
            <a
              href={universityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-accent"
            >
              {university}
            </a>
          </p>
          {period && <p className="mt-3 text-sm opacity-60">{period}</p>}
        </div>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-current/15 bg-current/15">
          {semesters.map((s) => (
            <div key={s.label} className="bg-background p-5">
              <dt className="text-sm opacity-60">{s.label}</dt>
              <dd className="mt-1 font-serif text-3xl">{s.sgpa.toFixed(2)}</dd>
              <span className="text-xs opacity-50">SGPA</span>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}