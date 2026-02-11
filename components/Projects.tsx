'use client';

import { motion } from "framer-motion";

const projects = [
  {
    title: "Trushop Platform",
    technologies: ["React", "Next.js", "Material UI", "TypeScript"],
    points: [
      "Designed seller onboarding workflows that reduced onboarding time by 30%.",
      "Developed product listing and management UI supporting 100+ active sellers.",
      "Improved frontend responsiveness and accessibility, increasing mobile engagement by 25%.",
      "Ensured smooth cross-browser compatibility and performance optimization.",
    ],
  },
  {
    title: "Investorey Platform",
    technologies: ["React", "Next.js", "Material UI", "TypeScript"],
    points: [
      "Developed user-facing dashboards displaying real-time investment data.",
      "Optimized component rendering, reducing unnecessary re-renders by 20%.",
      "Enhanced UX through improved layouts, typography, and interaction patterns.",
      "Supported scalable frontend architecture for future feature expansion.",
    ],
  },
  {
    title: "Investorey Partner (Arthavilla)",
    technologies: ["React", "Next.js", "Material UI", "Tailwind CSS", "TypeScript"],
    points: [
      "Built dynamic real estate dashboards used by high-net-worth clients.",
      "Created reusable components, reducing future development effort by 25%.",
      "Debugged and resolved production issues, improving platform stability and UI reliability.",
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-semibold mb-16 border-b border-slate-700 pb-4"
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-10">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="bg-slate-900 rounded-xl p-6 shadow-md hover:shadow-lg transition cursor-default"
          >
            <h3 className="text-xl font-bold mb-3">{project.title}</h3>

            <p className="mb-3 text-sky-400 font-mono text-sm">
              {project.technologies.join(" · ")}
            </p>

            <ul className="list-disc list-inside text-slate-400 space-y-2 text-sm">
              {project.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}