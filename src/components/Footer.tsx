import { ArrowUpRight } from "lucide-react";
export function Footer() {
  return (
    <footer
      id="footer"
      className="py-12 mt-12 border-t border-gray-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-6 text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300"
    >
      <div className="flex gap-6">
        <a
          href="mailto:etunere@gmail.com"
          className="hover:text-black dark:hover:text-white transition-colors flex items-center gap-1"
        >
          Email <ArrowUpRight size={14} />
        </a>
        <a
          href="https://www.linkedin.com/in/tunere-ereibor/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-black dark:hover:text-white transition-colors flex items-center gap-1"
        >
          LinkedIn <ArrowUpRight size={14} />
        </a>
        <a
          href="https://github.com/ereibor"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-black dark:hover:text-white transition-colors flex items-center gap-1"
        >
          GitHub <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
