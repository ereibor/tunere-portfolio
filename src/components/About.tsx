const SKILLS = [
  "TypeScript",
  "NestJS",
  "Java",
  "Node.js",
  "Golang",
  "Flutter",
  "ReactJS",
  "GraphQL",
  "React Native",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Docker",
  "AWS",
  "Git",
  "CI/CD",
  "REST APIs",
];

export function About() {
  return (
    <section id="about" className="py-16">
      <h2 className="text-xl font-semibold mb-8">About me</h2>
      <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
        <div className="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4 text-[15px]">
          <p>
            I fell in love with computers at a young age, spending time
            exploring how they work and building curiosity around software and
            technology. That interest led me to study Computer Science at
            university, where I strengthened my foundation in software
            development and problem-solving.
          </p>
          <p>
            I’m a full-stack software engineer focused on building scalable web
            and mobile applications. I enjoy turning ideas into real, usable
            products and working across both frontend and backend systems.
          </p>
          <p>
            When I'm not coding, you'll find me playing my Guitars, reading, or
            exploring the outdoors. I love learning new things and challenging
            myself to grow as a developer and as a person.
          </p>
          <div className="pt-2">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Skills
            </h3>
            <ul className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium text-gray-700 dark:text-gray-300 transition-colors"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
