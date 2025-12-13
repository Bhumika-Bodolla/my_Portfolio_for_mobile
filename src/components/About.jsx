import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="container about-section">
      <div className="about-grid">

        <motion.img
          src={`${import.meta.env.BASE_URL}images/bhumika_photo.jpg`}

          className="about-img"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          alt="profile"
        />

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2>About Me</h2>

          <p className="about-text">
            I am <b>Bodolla Bhumika</b>, a passionate Computer Science Engineering student
            focused on building modern, visually appealing, and user-friendly web applications.
            I specialize in React, JavaScript, Python, SQL, and UI/UX development.
          </p>

          <p className="about-text">
            I enjoy working on real-time projects, improving performance, learning new frameworks,
            and designing responsive applications that solve real problems.
          </p>

          {/* PERSONAL DETAILS */}
          <h3 className="sub-heading">Personal Details</h3>

          <ul className="details-list">
            <li><b>Date of Birth:</b> 7 April 2004</li>
            <li><b>Email:</b> bhumikabodolla@gmail.com</li>
            <li><b>Address:</b> Hyderabad, Telangana</li>
            <li><b>Languages Known:</b> English, Telugu, Hindi</li>
          </ul>

          {/* STRENGTHS */}
          <h3 className="sub-heading">Strengths</h3>
          <ul className="details-list">
            <li>Quick Learner & Problem Solver</li>
            <li>Good Communication & Leadership</li>
            <li>Strong at Full stack Development & UI Skills</li>
            <li>Passionate about Clean Design & Performance</li>
            <li></li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
