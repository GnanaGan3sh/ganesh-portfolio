import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="about" className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-900 to-gray-700 text-white">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold mb-4"
      >
        Hi, I'm Ganesh
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="text-xl max-w-xl text-center"
      >
        Fullstack Developer | React, JavaScript, Tailwind & Framer Motion Enthusiast
      </motion.p>
    </section>
  );
}
