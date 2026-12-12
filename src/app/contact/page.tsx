"use client";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";

// The site is static, so nothing on a server can receive a form. Sending hands the message to
// the visitor's own email app, addressed here. The address is kept in two parts so it is not in
// the page as plain text for address harvesters; to route messages elsewhere, change this line.
const INBOX = { user: "ayw34", host: "cornell.edu" };

export default function ContactPage() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Cognify inquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${INBOX.user}@${INBOX.host}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center py-20 px-4 relative overflow-x-hidden">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-extrabold mb-8 bg-gradient-to-r from-[#5f5fff] via-[#a259ff] to-[#00fff0] bg-clip-text text-transparent"
      >
        Contact Cognify
      </motion.h1>
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
        className="bg-white/5 rounded-2xl shadow-xl p-8 max-w-lg w-full flex flex-col gap-6 border border-[#5f5fff]/20"
      >
        <motion.input
          whileFocus={{ scale: 1.03, boxShadow: "0 0 16px #5f5fff" }}
          type="text"
          name="name"
          required
          autoComplete="name"
          aria-label="Your name"
          placeholder="Your Name"
          className="rounded-lg px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#5f5fff] transition"
        />
        <motion.input
          whileFocus={{ scale: 1.03, boxShadow: "0 0 16px #a259ff" }}
          type="email"
          name="email"
          required
          autoComplete="email"
          aria-label="Your email"
          placeholder="Your Email"
          className="rounded-lg px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#a259ff] transition"
        />
        <motion.textarea
          whileFocus={{ scale: 1.03, boxShadow: "0 0 16px #00fff0" }}
          name="message"
          required
          aria-label="Your message"
          placeholder="Your Message"
          rows={5}
          className="rounded-lg px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#00fff0] transition resize-none"
        />
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 24px #00fff0" }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="mt-2 rounded-lg bg-gradient-to-r from-[#5f5fff] via-[#a259ff] to-[#00fff0] py-3 font-bold text-lg shadow-lg hover:scale-105 transition-transform"
        >
          Send Message
        </motion.button>
        <p className="text-base text-white/80" role="status">
          {opened ? (
            <>
              Your email app should now show the message, ready to send. If nothing opened, write to{" "}
              <span className="font-bold text-white">
                {INBOX.user}@{INBOX.host}
              </span>
              .
            </>
          ) : (
            "Sending opens your email app with the message filled in."
          )}
        </p>
      </motion.form>
    </main>
  );
}
