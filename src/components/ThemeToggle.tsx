"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
    function toggleTheme() {
        const isDark = document.documentElement.classList.toggle("dark");
        try {
            localStorage.setItem("theme", isDark ? "dark" : "light");
        } catch {

        }
    }

    return (
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-surface'
          >
            <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
            <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
          </button>
    );
}