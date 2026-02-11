'use client';

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-6 py-32">
        {/* Section heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-6 text-slate-400 leading-relaxed"
          >
            <p>
              I’m <span className="text-slate-200 font-medium">Suyog Surpan</span>,
              a frontend-focused engineer who enjoys turning complex ideas into
              clean, intuitive user experiences.
            </p>

            <p>
              I’ve worked as a Full Stack Engineer, but my strength lies in
              crafting <span className="text-slate-200">modern, performant UIs</span> using
              React and Next.js. I care deeply about accessibility, smooth
              interactions, and scalable component design.
            </p>

            <p>
              When I’m not coding, I enjoy learning new frontend patterns,
              improving UI performance, and building personal projects that
              challenge my creativity.
            </p>
          </motion.div>

          {/* Right stats / highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { label: "Experience", value: "2+ Years" },
              { label: "Frontend Focus", value: "React / Next.js" },
              { label: "UI Philosophy", value: "Clean & Performant" },
              { label: "Currently", value: "Open to Opportunities" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 p-6"
              >
                <div className="text-2xl font-semibold text-slate-100">
                  {item.value}
                </div>
                <div className="mt-2 text-sm text-slate-400">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}