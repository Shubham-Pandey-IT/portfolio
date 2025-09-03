export default function Skills() {
  const skills = {
    "Programming Languages": ["C++", "HTML", "CSS", "JavaScript", "Python", "C"],
    "Frontend": ["React.js", "Redux", "Context API", "Bootstrap", "Tailwind CSS", "Material UI", "Firebase", "EJS"],
    "Backend": ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
    "Database & Cloud": ["MongoDB", "MySQL", "Amazon AWS", "Microsoft Azure"],
    "Developer Tools": ["Git", "GitHub", "VS Code", "Linux", "Postman"],
  };

  return (
    <section id="skills" className="bg-gray-100 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-10 text-center">Technical Skills</h3>

        <div className="grid md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([category, items], i) => (
            <div key={i} className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
              <h4 className="text-xl font-semibold mb-4 text-blue-600">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
