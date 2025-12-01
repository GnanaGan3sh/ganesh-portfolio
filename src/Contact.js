export default function Contact() {
  return (
    <section id="contact" className="min-h-screen p-10 bg-gray-900 text-white flex flex-col items-center justify-center">
      <h2 className="text-4xl font-bold mb-8">Contact Me</h2>
      <form className="flex flex-col w-full max-w-lg space-y-4">
        <input type="text" placeholder="Your Name" className="p-3 rounded bg-gray-800 border border-gray-600" />
        <input type="email" placeholder="Your Email" className="p-3 rounded bg-gray-800 border border-gray-600" />
        <textarea placeholder="Your Message" className="p-3 rounded bg-gray-800 border border-gray-600"></textarea>
        <button type="submit" className="bg-yellow-400 text-gray-900 p-3 rounded font-bold hover:bg-yellow-500 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
