'use client';

import { motion } from "framer-motion";

const roles = [
  "Modern Web Apps",
  "Performant UIs",
  "Scalable Frontends",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold tracking-tight"
        >
          Hi, I’m{" "}
          <span className="text-indigo-400">Suyog Surpan</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-xl text-slate-400"
        >
          I build{" "}
          <span className="text-slate-100 font-medium">
            {roles[0]}
          </span>
        </motion.p>

        {/* Tech pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {["React", "Next.js", "TypeScript", "Tailwind"].map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 px-4 py-1 text-sm text-slate-300"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-xl bg-indigo-500 px-6 py-3 font-medium text-white hover:bg-indigo-400 transition"
          >
            View Projects
          </a>
          <a
            href="/resume.pdf"
            className="rounded-xl border border-white/15 px-6 py-3 font-medium text-slate-200 hover:bg-white/5 transition"
          >
            Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}