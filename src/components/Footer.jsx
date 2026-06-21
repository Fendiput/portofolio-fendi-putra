import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-cyan-500/20 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-2xl font-bold text-white">
          Fendi Putra
        </h2>

        <p className="text-gray-400 mt-2">
          Web Developer | React Developer
        </p>

        <div className="flex justify-center gap-6 mt-5 text-2xl text-white">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>

          <a href="https://instagram.com/" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
        </div>

        <p className="text-gray-500 text-sm mt-6">
          © 2026 Fendi Putra. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}