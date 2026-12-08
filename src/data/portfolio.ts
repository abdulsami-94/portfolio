export type NavLink = {
    label: string;
    href: string;
};

export type SocialLink = {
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

export type Project = {
  name: string;
  tagline: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  challenge: { problem: string; solution: string };
  screenshots: { src: string; alt: string }[];
  liveUrl: string;
  repoUrl: string;
};

export const projects: Project[] = [
  {
    name: "Marquee",
    tagline: "A movie discovery and watchlist app",
    description:
      "Marquee lets you browse popular movies, search for any title, read the details, and build a personal watchlist.",
    problem:
      "Finding something to watch and remembering it later usually means scattered notes and tabs. Marquee keeps discovery and your watchlist in one place.",
    features: [
      "Browse popular movies",
      "Search movies by title",
      "View full movie details",
      "Add and remove movies from a watchlist",
      "Watchlist saved in browser storage",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TMDB API"],
    challenge: {
      problem:
        "The search bar sometimes triggered unwanted navigation to the /search page when the user navigated between routes, even without entering a new search query.",
      solution: "Refined the search behavior so navigation only occurs after actual user input. Used a React ref to track pathname changes, initialized the input from URL search parameters, handled Enter as an immediate search action, and prevented unwanted redirects when clearing the input on other pages.",
    },
    screenshots: [
      {
        src: "/images/marquee/homePage.png",
        alt: "Marquee homepage showing a grid of popular movies",
      },
      {
        src: "/images/marquee/singleMovieDetails.png",
        alt: "Marquee movie details page for a single film",
      },
    ],
    liveUrl: "https://marquee-wine-ten.vercel.app",
    repoUrl: "https://github.com/abdulsami-94/marquee",
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  college: "ASM's College of Commerce, Science and Information Technology (CSIT)",
  university: "Savitribai Phule Pune University",
  universityUrl: "https://en.wikipedia.org/wiki/Savitribai_Phule_Pune_University",
  period: "2024-2027",
  semesters: [
    { label: "Semester 1", sgpa: 8.55 },
    { label: "Semester 2", sgpa: 8.64 },
    { label: "Semester 3", sgpa: 8.36 },
    { label: "Semester 4", sgpa: 8.27 },
  ],
} as const;

export const contact = {
  email: "abdulsamishaikh232@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdul-sami-shaikh-0b95792b6",
  github: "https://github.com/abdulsami-94",
  resume: "/resume.pdf",
} as const;