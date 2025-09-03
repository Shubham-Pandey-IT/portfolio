export default function Hero() {
  return (
    <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">Hi, I'm Shubham 👋</h2>
      <p className="text-xl max-w-2xl mx-auto">
        Full Stack Developer | Passionate about building scalable web applications
      </p>
      <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
        <a href="#projects" className="bg-white text-blue-600 px-6 py-3 rounded-xl shadow hover:bg-gray-100">
          View Projects
        </a>
        <a href="#contact" className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-blue-600">
          Contact Me
        </a>
      </div>
    </section>
  );
}
