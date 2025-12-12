import React from "react";
import { motion } from "framer-motion";

export default function Timeline() {
  const events = [
    { year: "2022", title: "Started Engineering", desc: "Began B.Tech CSE and explored web dev." },
    { year: "2023", title: "Built Projects", desc: "Built EcoCart, Expense Tracker and more." },
    { year: "2024", title: "UI & Animations", desc: "Focused on Framer Motion & modern UI." }
  ];

  return (
    <section id="timeline" className="container">
      <h2 className="section-title">My Journey</h2>
      <div className="timeline">
        {events.map((e, i) => (
          <motion.div
            key={i}
            className="timeline-item"
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="timeline-year">{e.year}</div>
            <div className="timeline-content">
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
