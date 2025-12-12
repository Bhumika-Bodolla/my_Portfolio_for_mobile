import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiUser, FiMessageCircle, FiPhone } from "react-icons/fi";

export default function Contact() {
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    setSuccessMsg("Message sent successfully! I will reach out soon 😊");

    setTimeout(() => setSuccessMsg(""), 4000);
  };

  return (
    <section id="contact" className="contact-container">
      <motion.h2
        className="contact-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Contact Me
      </motion.h2>

      <div className="contact-grid">

        {/* LEFT DETAILS BOX */}
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h3 className="contact-subtitle">Let’s Connect 💬</h3>

          <p className="contact-text">
            I’m always open to discussing new projects, collaborations, or opportunities.
          </p>

          <div className="contact-info-item">
            <FiMail className="contact-icon" />
            <span>bhumibodolla@gmail.com</span>
          </div>

          <div className="contact-info-item">
            <FiPhone className="contact-icon" />
            <span>+91 9014178325</span>
          </div>
        </motion.div>

        {/* RIGHT FORM BOX */}
        <motion.form
          className="contact-form-box"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          {successMsg && <p className="contact-success">{successMsg}</p>}

          <div className="field">
            <FiUser className="field-icon" />
            <input type="text" required placeholder="Your Name" />
          </div>

          <div className="field">
            <FiMail className="field-icon" />
            <input type="email" required placeholder="Your Email" />
          </div>

          <div className="field textarea">
            <FiMessageCircle className="field-icon" />
            <textarea required placeholder="Your Message"></textarea>
          </div>

          <motion.button
            type="submit"
            className="contact-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message 🚀
          </motion.button>
        </motion.form>

      </div>
    </section>
  );
}
