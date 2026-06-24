const exp = [
  {
    year: "2025 - now",
    title: "Software Engineer at Easy Volts",
    desc: "Full-stack apps with AWS serverless, Next.js, GraphQL & TypeScript",
  },
  {
    year: "2024 - 2025",
    title: "Software Engineer at Devheit",
    desc: "Frontend UIs with React, Next.js & Tailwind; RESTful API integration",
  },
  {
    year: "2022 - 2024",
    title: "Software Engineer at Decagon",
    desc: "Node.js full-stack developer",
  },
  {
    year: "2021 - 2022",
    title: "Intern at Nigeria Police Force ICT Department",
    desc: "Learned web development fundamentals hands-on, building and maintaining apps with JavaScript, Node.js & React",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-16">
      <h2 className="text-xl font-semibold mb-12">Experience</h2>
      <div className="flex flex-col gap-10">
        {exp.map((e, i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row sm:gap-12 items-start group"
          >
            <div className="text-gray-400 dark:text-gray-500 text-sm w-32 shrink-0 mb-2 sm:mb-0 pt-1 font-medium">
              {e.year}
            </div>
            <div>
              <h3 className="text-base font-medium mb-1">{e.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                {e.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
