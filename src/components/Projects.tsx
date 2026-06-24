import { Github, ExternalLink } from "lucide-react";
const projects = [
  {
    title: "Paydeet",
    desc: "Flawless payment integration across mobile and web platforms",
    img: "/getpaydeet-2026-06-24-07_42_59.png",
    bg: "bg-zinc-100 dark:bg-zinc-900",
    github: null,
    live: "https://getpaydeet.com/",
  },
  {
    title: "Jobplaza",
    desc: "A job board connecting candidates with their dream roles",
    img: "/jobplaza-ng-2026-06-24-07_43_52.png",
    bg: "bg-zinc-100 dark:bg-zinc-900",
    github: null,
    live: "https://app-dev.jobplaza.ng/",
  },
];

export function Projects() {
  return (
    <section id="work" className="py-16">
      <h2 className="text-xl font-semibold mb-8">Projects</h2>
      <div className="flex flex-col gap-16">
        {projects.map((p, i) => (
          <div key={i} className="group">
            <div
              className={`w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden ${p.bg} mb-6 flex items-center justify-center p-4 sm:p-8 transition-colors duration-300`}
            >
              <img
                src={p.img}
                alt={`${p.title} project screenshot`}
                className="w-full h-full object-cover object-top rounded-xl shadow-2xl group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <h3 className="text-lg font-medium mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {p.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
              {p.desc}
            </p>
            <div className="flex flex-wrap gap-3">
              {p.github ? (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-zinc-800 text-sm font-medium hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                >
                  <Github size={16} />
                  GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-zinc-800 text-sm font-medium text-gray-400">
                  <Github size={16} />
                  Private
                </span>
              )}
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-black dark:bg-white text-white dark:text-black text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white focus:ring-offset-2 focus:ring-offset-[#fafafa] dark:focus:ring-offset-[#111111]"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
