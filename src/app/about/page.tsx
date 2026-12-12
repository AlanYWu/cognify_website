"use client";
import { motion } from "framer-motion";

// Each row is on record: the founding date, the award and the accelerator come from a
// co-founder's CV, and the hardware work matches the roadmap on the home page. Add a row only
// for something that has happened, and give it a date only when the date is known.
const milestones = [
  { label: "October 2024", event: "Cognify founded with a vision for accessible tech." },
  {
    label: "Prototype",
    event: "Took Mind Link from concept to a working prototype across hardware, firmware, and machine learning.",
  },
  { label: "Award", event: "Won $1,500 at a Beijing startup competition." },
  {
    label: "Accelerator",
    event: "Admitted to the SSG Accelerator, with mentorship from the Polsky Center at the University of Chicago.",
  },
  { label: "Now", event: "Engineering a next-generation EEG device with electrodes under 1 mm²." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center py-20 px-4 relative overflow-x-hidden">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-extrabold mb-8 bg-gradient-to-r from-[#5f5fff] via-[#a259ff] to-[#00fff0] bg-clip-text text-transparent"
      >
        About Cognify
      </motion.h1>
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
        className="max-w-3xl text-lg md:text-xl text-white/90 space-y-8 mb-16"
      >
        <p>
          Cognify is on a mission to empower individuals with mobility impairments through innovative, accessible, and intelligent assistive technology. Our vision is a world where everyone can interact with technology effortlessly, regardless of physical limitations.
        </p>
        <p>
          Founded by a team passionate about AI and neuroscience, Cognify is dedicated to building solutions that transform lives and open new possibilities for independence and connection.
        </p>
      </motion.section>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
        className="w-full flex flex-col items-center"
      >
        <h2 className="text-2xl font-bold mb-6 text-[#a259ff]">Our Journey</h2>
        <div className="w-full max-w-3xl">
          {milestones.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.15, duration: 1, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-[13rem_1fr] gap-x-8 gap-y-1 items-baseline border-t border-white/15 py-5"
            >
              <div className="text-2xl font-extrabold bg-gradient-to-r from-[#5f5fff] via-[#a259ff] to-[#00fff0] bg-clip-text text-transparent">
                {item.label}
              </div>
              <div className="text-white/90 text-lg">{item.event}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </main>
  );
} 