import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const [modalData, setModalData] = useState(null);

  const projects = [
  {
    name: "EcoCart",
    desc: "AI-based Sustainable Shopping Assistant",
    tech: "React + Flask + Bootstrap",
    img: `${import.meta.env.BASE_URL}images/ecocart.jpg`,
    link: "https://github.com/Bhumika-Bodolla/Eco_Cart"
  },
  {
    name: "EPLQ",
    desc: "Practice Questions Web App",
    tech: "JS(DOM), Bootstrap",
    img: `${import.meta.env.BASE_URL}images/eplq.jpg`,
    link: "https://github.com/Bhumika-Bodolla/EPLQ-webdev"
  },
  {
    name: "Restaurant Menu",
    desc: "Interactive restaurant UI",
    tech: "HTML+ Bootstrap",
    img: `${import.meta.env.BASE_URL}images/restaurant.jpg`,
    link: "https://github.com/Bhumika-Bodolla/restuarent-menu"
  },
  {
    name: "Virtual Pet Simulator",
    desc: "Fun virtual pet game",
    tech: "HTML + JS",
    img: `${import.meta.env.BASE_URL}images/pet.jpg`,
    link: "https://github.com/Bhumika-Bodolla/virtual-pet-simulator"
  },
  {
    name: "Expense Tracker",
    desc: "Track and manage expenses",
    tech: "HTML + CSS + JS",
    img: `${import.meta.env.BASE_URL}images/expense.jpg`,
    link: "https://github.com/Bhumika-Bodolla/expense-tracker"
  }
];


  return (
    <section id="projects" className="container">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            onClick={() => setModalData(p)}
            role="button"
          >
            <img src={p.img} className="project-img" alt={p.name} />
            <div className="project-content">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <span className="tech">{p.tech}</span>
              <div style={{ marginTop: 12 }}>
                <a href={p.link} target="_blank" rel="noreferrer" className="btn-sm">Source Code →</a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {modalData && (
        <div className="modal-bg" onClick={() => setModalData(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2>{modalData.name}</h2>
            <p>{modalData.desc}</p>
            <p><b>Tech:</b> {modalData.tech}</p>
            <div style={{ marginTop: 12 }}>
              <a href={modalData.link} target="_blank" rel="noreferrer" className="btn-sm">View on GitHub</a>
              <button onClick={() => setModalData(null)} style={{ marginLeft: 8 }} className="btn-sm-outline">Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
