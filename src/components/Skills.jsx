import React from "react";
import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    "React",
    "JavaScript",
    "Python",
    "SQL",
    "Bootstrap",
    "HTML/CSS",
    "DSA",
    "Git"
  ];

  return (
    <section id="skills" className="container">
      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">
        {skills.map((s, i) => (
          <motion.div
            key={s}
            className="skill-card-2"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            {s}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
