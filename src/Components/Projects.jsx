export default function Projects() {
  const projects = [
    {
      title: "Dev Tinder",
      desc: "A developer matchmaking platform with real-time chat, custom feed API, and Razorpay integration.",
      link: "https://dev-tinder-web-eight.vercel.app/", // ✅ Live Link
    },
    {
      title: "CodeSync",
      desc: "A real-time collaborative code editor supporting 10+ languages with WebSocket sync.",
      link: "", // ❌ Not live yet → will be hidden
    },
    {
      title: "NetflixGPT",
      desc: "React-based movie streaming app with Firebase authentication and TMDB API integration.",
      link: "https://netflix-gpt-green-three.vercel.app/", // ❌ Not live yet → will be hidden
    },
  ];

  return (
    <section id="projects" className="max-w-6xl mx-auto py-20 px-6">
      <h3 className="text-3xl font-bold mb-6">Projects</h3>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
          >
            <h4 className="text-xl font-semibold">{p.title}</h4>
            <p className="mt-2 text-gray-600">{p.desc}</p>

            {/* Show button only if link exists */}
            {p.link && (
              <a
                href={p.link}
                target="_blank"
                className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Live Demo →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
