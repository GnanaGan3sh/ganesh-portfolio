export default function Resume() {
  return (
    <section id="resume" className="min-h-screen p-10 bg-gray-800 text-white flex flex-col items-center justify-center">
      <h2 className="text-4xl font-bold mb-8">Resume</h2>
      <a
        href="/Ganesh_Resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="bg-yellow-400 text-gray-900 p-4 rounded font-bold hover:bg-yellow-500 transition"
      >
        Download Resume
      </a>
    </section>
  );
}
