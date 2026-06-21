import { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "fendi_23",
        "template_2025",
        form.current,
        "MVWpQ0uTfvSiWcikm"
      )
      .then(
        () => {
          alert("Pesan berhasil dikirim!");
          form.current.reset();
        },
        (error) => {
          alert("Gagal mengirim pesan");
          console.log(error);
        }
      );
  };

  return (
    <section id="contact" className="py-32 bg-black">
      <h2 className="text-center text-5xl font-bold text-cyan-400 mb-16">
        Contact Me
      </h2>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="max-w-2xl mx-auto px-8 space-y-6"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Nama"
          required
          className="w-full p-4 rounded-xl bg-slate-900 text-white border border-slate-700"
        />

        <input
          type="email"
          name="user_email"
          placeholder="Email"
          required
          className="w-full p-4 rounded-xl bg-slate-900 text-white border border-slate-700"
        />

        <textarea
          name="message"
          rows="5"
          placeholder="Pesan"
          required
          className="w-full p-4 rounded-xl bg-slate-900 text-white border border-slate-700"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-xl text-white font-bold"
        >
          Kirim Pesan
        </button>
      </form>
    </section>
  );
}