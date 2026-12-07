import { about } from "../data/portfolio";

export default function About() {
    return (
        <section
            id="about"
            className="container-page section scroll-mt-16 border-t border-border"
        >
            <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
                <div>
                    <p className="eyebrow">About</p>
                    <h2 className="mt-4 text-5xl md:text-7xl">{about.heading}</h2>
                </div>

                <div className="space-y-6 text-lg text-muted">
                    {about.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
            </div>
        </section>
    );
}