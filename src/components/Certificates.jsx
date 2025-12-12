import React from "react";
import { motion } from "framer-motion";

export default function Certificates() {
  const certificates = [
    {
      title: "Frontend Development Internship Certificate",
      issuer: "Unified Mentor",
      date: "Dec 2025",
      link: "https://unifiedmentor.com/"
    },
    // {
    //   title: "Python Programming Certificate",
    //   issuer: "Great Learning / Coursera",
    //   date: "2024",
    // //   link: "https://www.coursera.org/"
    // },
    {
      title: "Python Development Internship Certificate",
      issuer: "Octanet Services",
      date: "2024",
      link: "https://octanet.in/"
    },
    {
      title: "Advance Bug Bounty Hunting  Certificate",
      issuer: "Xcoode Academy",
      date: "2023",
    //   link: "https://medium.com/@xcoode/automation-for-target-surface-information-gathering-xcoode-ai-prompting-for-bug-bounty-giants-a545dadc87dc"
    }
  ];

  return (
    <section id="certificates" className="container">
      <h2 className="section-title">Certificates</h2>

      <div className="cert-list">
        {certificates.map((c, i) => (
          <motion.div
            key={i}
            className="cert-item"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <h3 className="cert-title">{c.title}</h3>
            <p className="cert-issuer"><b>Issued By:</b> {c.issuer}</p>
            <p className="cert-date"><b>Date:</b> {c.date}</p>
            <a 
              href={c.link} 
              target="_blank" 
              rel="noreferrer"
              className="btn-sm"
            >
              View Source →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
