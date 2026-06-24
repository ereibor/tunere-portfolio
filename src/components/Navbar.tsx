import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-gray-200 dark:border-zinc-800 rounded-full px-4 py-3 flex items-center justify-between shadow-sm transition-colors duration-300">
      <div className="w-8" aria-hidden="true" />
      <div className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
        <button
          onClick={() => scrollTo("home")}
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          Home
        </button>
        <button
          onClick={() => scrollTo("work")}
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          Work
        </button>
        <button
          onClick={() => scrollTo("about")}
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          About
        </button>
        <button
          onClick={() => scrollTo("contact")}
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          Contact
        </button>
      </div>
      <button
        onClick={() => setIsDark(!isDark)}
        className="w-8 h-8 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Toggle dark mode"
      >
        {isDark ? <Sun size={14} /> : <Moon size={14} />}
      </button>
    </nav>
  );
}
