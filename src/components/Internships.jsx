import React from "react";
import { motion } from "framer-motion";

export default function Internships() {
  const internships = [
    {
      role: "Frontend Web Developer  Intern",
      company: "Unified Mentor",
      duration: "sep 2024 – dec 2025",
      details:
        "Developed real-time projects including a modern portfolio, virtual pet simulator, and EPLQ platform. Strengthened skills in React, JavaScript, and responsive UI design while learning clean coding and practical problem-solving.”",
      tech: "HTML, JavaScript, Bootstrap"
    },
    {
      role: "Python  web developer Intern",
      company: "Octanet services",
      duration: "jan 2025 – feb 2025",
      details:
        "I have completed a remote internship at Octanet Services, where I gained hands-on experience in python web development. Working remotely helped me develop strong communication and time-management skills. Grateful for the opportunity to contribute and learn from a talented team!",
      tech: "Python, Flask, APIs"
    }
  ];

  return (
    <section id="internships" className="container">
      <h2 className="section-title">Internships</h2>

      <div className="internship-wrapper">
        {internships.map((item, idx) => (
          <motion.div
            key={idx}
            className="internship-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3>{item.role}</h3>
            <p className="company">{item.company}</p>
            <p className="duration">{item.duration}</p>
            <p className="details">{item.details}</p>
            <p className="tech"><b>Technologies:</b> {item.tech}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
