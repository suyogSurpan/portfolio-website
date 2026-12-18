'use client';

import { useRef } from "react";
import { useInView } from "framer-motion";

const useSkillsCircle = (skillsCount, radius = 150) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const positions = Array.from({ length: skillsCount }).map((_, index) => {
    const angle = (index / skillsCount) * 2 * Math.PI;

    return {
      x: radius * Math.cos(angle),
      y: radius * Math.sin(angle),
    };
  });

  return { containerRef, isInView, positions };
};

export default useSkillsCircle;
