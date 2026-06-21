import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import profile from "../assets/images.webp";

export default function Hero() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-8 overflow-hidden relative">

      {/* Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-10 items-center z-10">

        {/* Kiri */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 text-xl mb-4">
            Hi, I'm
          </p>

          <h1 className="text-7xl font-extrabold leading-tight">
            Fendi <br />
            <span className="text-cyan-400 drop-shadow-[0_0_20px_#06b6d4]">
              Putra
            </span>
          </h1>

          <p className="text-gray-400 text-xl mt-6">
            Frontend Developer | React | Tailwind CSS
          </p>

          <div className="flex gap-4 mt-8">
            <button className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
              Portfolio
            </button>

            <button className="px-6 py-3 rounded-xl border border-gray-600 hover:border-cyan-400 transition">
              Contact
            </button>
            <a
              href="/CV-Fendi.pdf"
               download
               className="ml-4 px-8 py-4 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
              Download CV
</a>
          </div>

          <div className="flex gap-6 mt-8 text-3xl">

            <a
               href="https://github.com/Fendiput"
               target="_blank"
               rel="noreferrer"
            >
              <FaGithub className="hover:text-cyan-400 hover:scale-110 cursor-pointer transition-all duration-300" />
            </a>

            <a
               href="https://www.linkedin.com/in/fendi-putra-352505411?utm_source=share_via&utm_content=profile&utm_medium=member_android1"
               target="_blank"
               rel="noreferrer"
            >
              <FaLinkedin className="hover:text-cyan-400 hover:scale-110 cursor-pointer transition-all duration-300" />
            </a>

             <a
               href="https://instagram.com/whenyaaa____"
               target="_blank"
               rel="noreferrer"
            >
              <FaInstagram className="hover:text-cyan-400 hover:scale-110 cursor-pointer transition-all duration-300" />
             </a>

</div>
        </motion.div>

        {/* Kanan */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-30 rounded-full"></div>

            <img
              src={profile}
              alt="profile"
              className="relative w-80 h-80 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.5)]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}