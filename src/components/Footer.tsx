export default async function Footer() {
  "use cache";

  return (
    <footer className="mx-auto max-w-5xl px-6 py-10 text-sm opacity-60">
      <div className="flex flex-col justify-between gap-2 border-t border-current/15 pt-6 sm:flex-row">
        <p>© {new Date().getFullYear()} Abdul Sami</p>
        <p>Built with Next.js, Tailwind CSS and TypeScript</p>
      </div>
    </footer>
  );
}