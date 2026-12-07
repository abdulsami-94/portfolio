export type NavLink = {
    label: string;
    href: string;
};

export const siteConfig = {
    name: "Abdul Sami",
    shortName: "AS",
};

export const navLinks: NavLink[] = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
];

export const hero = {
    eyebrow: "Frontend developer",
    headline: "Abdul Sami",
    intro:
    "BCA student building fast, accessible interface with React, Next,js, and TypeScript. Currently looking for a jounior frontend role.",
};

export const socialLinks: SocialLink[] = [
    { label: "GitHub", href: "https://github.com/abdulsami-94" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-sami-shaikh-0b95792b6" },
    { label: "Email", href: "mailto:abdulsamishaikh232@gmail.com" },
];

export const resumeHref = "/resume.pdf";

export const about = {
    heading: "A bit about me",
    paragraphs: [
        "I'm a BCA student who enjoys turning ideas into working interfaces. I build with React, Next.js, TypeScript, and Tailwind CSS.",
        "Marquee, a movie watchlist app, is my most complete project so far. I'm looking for a junior frontend role where I can keep learning on a real team.",
    ],
};

export type SkillGroup = {
    title: string;
    description: string;
    items: string[];
};

export const skills = {
  heading: "What I work with",
  groups: [
    {
      title: "Comfortable with",
      description: "Things I've built with and can explain.",
      items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git & GitHub"],
    },
    {
      title: "Working knowledge",
      description: "Used in projects, still sharpening.",
      items: ["Next.js", "TypeScript", "REST APIs"],
    },
    {
      title: "Currently learning",
      description: "What I'm focusing on next.",
      items: ["Testing", "Accessibility", "Performance"],
    },
  ] satisfies SkillGroup[],
};