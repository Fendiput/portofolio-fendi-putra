const projects = [
  {
    title: "Portfolio Website",
    description:
      "Website portfolio modern menggunakan React JS dan Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    github: "https://github.com/Fendiput",
    demo : "#"
  },
  {
    title: "Monitoring Jaringan",
    description:
      "Implementasi monitoring jaringan menggunakan LibreNMS.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    github: "https://github.com/Fendiput",
    demo : "#"
  },
  {
    title: "Database MySQL",
    description:
      "Perancangan database dan manajemen data menggunakan MySQL.",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d",
    github: "https://github.com/Fendiput",
    demo : "#"
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-32 bg-black text-white"
    >
      <h2 className="text-center text-5xl font-bold text-cyan-400 mb-16">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-8">

        {projects.map((project, index) => (
          <div
            key={index}
            className="
              bg-slate-900
              rounded-2xl
              overflow-hidden
              border border-slate-700
              hover:border-cyan-400
              hover:shadow-[0_0_25px_#06b6d4]
              transition-all
              duration-300
              hover:-translate-y-2
            "
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-6">
                {project.description}
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="
                  inline-block
                  px-5
                  py-2
                  rounded-lg
                  bg-cyan-500
                  hover:bg-cyan-600
                  transition
                "
              >
                View GitHub
              </a>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}