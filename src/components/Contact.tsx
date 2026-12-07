import { contact } from "../data/portfolio";

const links = [
  { label: "Email", href: `mailto:${contact.email}`, text: contact.email },
  { label: "LinkedIn", href: contact.linkedin, text: "abdul-sami-shaikh" },
  { label: "GitHub", href: contact.github, text: "abdulsami-94" },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="font-serif text-4xl md:text-5xl">Let's talk</h2>
      <p className="mt-4 max-w-xl opacity-80">
        I'm looking for junior frontend developer roles. The quickest way to
        reach me is email.
      </p>

      <ul className="mt-10 divide-y divide-current/15 border-y border-current/15">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...(l.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="flex items-baseline justify-between gap-4 py-5 transition-colors hover:text-accent"
            >
              <span className="text-sm opacity-60">{l.label}</span>
              <span className="font-serif text-xl md:text-2xl">{l.text}</span>
            </a>
          </li>
        ))}
      </ul>

      <a
        href={contact.resume}
        download
        className="mt-10 inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-white"
      >
        Download resume
      </a>
    </section>
  );
}