import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full flex justify-between items-center p-5 bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg z-50"
    >
      <h1 className="text-2xl font-bold cursor-pointer">Ganesh</h1>
      <ul className="hidden md:flex space-x-6 font-semibold">
        {["About", "Projects", "Resume", "Contact"].map((item) => (
          <li key={item} className="hover:text-yellow-300 cursor-pointer">
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
      <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
        <div className="w-6 h-1 bg-white my-1"></div>
        <div className="w-6 h-1 bg-white my-1"></div>
        <div className="w-6 h-1 bg-white my-1"></div>
      </div>
      {open && (
        <ul className="absolute top-full left-0 w-full bg-purple-700 flex flex-col items-center md:hidden">
          {["About", "Projects", "Resume", "Contact"].map((item) => (
            <li key={item} className="p-4 hover:text-yellow-300">
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>
      )}
    </motion.nav>
  );
}
