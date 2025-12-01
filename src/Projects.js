import { motion } from "framer-motion";

const projects = [
  { title: "Project 1", desc: "Cool project description", link: "#" },
  { title: "Project 2", desc: "Awesome project description", link: "#" },
  { title: "Project 3", desc: "Interactive web project", link: "#" },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen p-10 bg-gray-900 text-white">
      <h2 className="text-4xl font-bold mb-8 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((proj) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow"
            key={proj.title}
          >
            <h3 className="text-2xl font-semibold mb-2">{proj.title}</h3>
            <p className="text-gray-300 mb-4">{proj.desc}</p>
            <a href={proj.link} className="text-yellow-300 font-bold">
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
