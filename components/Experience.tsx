'use client';

import { motion } from "framer-motion";

const timeline = [
  {
    role: "Full Stack Engineer",
    company: "Current Company",
    period: "2024 – Present",
    points: [
      "Built scalable React components",
      "Improved performance and UX",
      "Worked closely with designers",
    ],
  },
  {
    role: "Full Stack Engineer",
    company: "Previous Company",
    period: "2022 – 2024",
    points: [
      "Frontend-heavy development with React",
      "Integrated REST APIs",
      "Maintained production codebase",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-12 border-b border-slate-700 pb-4">
        Experience
      </h2>

      <div className="relative border-l-2 border-slate-700 pl-8 space-y-16">
        {timeline.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative group cursor-default"
          >
            {/* Timeline Dot */}
            <span
              className="absolute -left-10 top-3 w-6 h-6 rounded-full border-2 border-sky-500 bg-slate-900
              transition group-hover:scale-110 group-hover:bg-sky-600"
            />
            
            <div
              className="p-6 bg-slate-900 rounded-xl shadow-md hover:shadow-lg transition
                hover:scale-[1.02]"
            >
              <h3 className="text-xl font-bold text-white">
                {item.role}
                <span className="text-sky-400 font-normal italic ml-2">
                  @ {item.company}
                </span>
              </h3>
              <p className="text-sm text-slate-400 mt-1">{item.period}</p>
              <ul className="list-disc list-inside mt-4 space-y-2 text-slate-400">
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}