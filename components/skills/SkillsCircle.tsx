'use client';

import { motion, Variants } from "framer-motion";
import styles from "./SkillsCircle.module.css";
import skillsData from "./skillsData";
import useSkillsCircle from "./useSkillsCircle";

const circleVariants: Variants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: { duration: 1.5, ease: "easeInOut" },
  },
};

const skillVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.5,
  },
  visible: (index:any) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: index * 0.15,
      type: "spring",
      stiffness: 120,
    },
  }),
};

const SkillsCircle = () => {
  const { containerRef, isInView, positions } = useSkillsCircle(
    skillsData.length,
    160
  );

  return (
    <section ref={containerRef} className={styles.wrapper}>
      <div className={styles.circleContainer}>
        {/* SVG Circle */}
        <svg className={styles.svg} width="400" height="400">
          <motion.circle
            cx="200"
            cy="200"
            r="160"
            className={styles.circle}
            variants={circleVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          />
        </svg>

        {/* Skills */}
        {skillsData.map((skill, index) => {
          const { x, y } = positions[index];

          return (
            <motion.div
              key={skill.id}
              className={styles.skill}
              custom={index}
              variants={skillVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              {skill.label}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsCircle;