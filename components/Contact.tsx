'use client';

import { Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-6">Contact</h2>
      <div className="flex gap-6">
        <a href="https://github.com/yourusername" aria-label="GitHub">
          <Github />
        </a>
        <a href="https://linkedin.com/in/yourprofile" aria-label="LinkedIn">
          <Linkedin />
        </a>
        <a href="mailto:your@email.com" aria-label="Email">
          <Mail />
        </a>
      </div>
    </section>
  );
}