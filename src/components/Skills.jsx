const skills = [
  { name: "HTML", level: "80%" },
  { name: "CSS", level: "60%" },
  { name: "Tailwind CSS", level: "40%" },
  { name: "JavaScript", level: "60%" },
  { name: "React JS", level: "60%" },
  { name: "MySQL", level: "80%" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-black">
      <h2 className="text-center text-5xl font-bold text-cyan-400 mb-16">
        Skills
      </h2>

      <div className="max-w-5xl mx-auto px-8 space-y-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-700"
          >
            <div className="flex justify-between mb-2">
              <span className="text-white font-semibold">
                {skill.name}
              </span>

              <span className="text-cyan-400">
                {skill.level}
              </span>
            </div>

            <div className="w-full bg-slate-700 rounded-full h-3">
              <div
                className="bg-cyan-400 h-3 rounded-full"
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}