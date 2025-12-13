import React from "react";
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        
        {/* LEFT CONTENT */}
        <div className="hero-left">
          <Parallax speed={-10}>
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              Hi, I'm <span className="highlight">Bodolla Bhumika</span>
            </motion.h1>
          </Parallax>

          <Parallax speed={5}>
            <motion.p
              className="tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              CSE Student • Full-Stack Developer • AI Enthusiast
            </motion.p>
          </Parallax>

          <motion.a
            href="#projects"
            className="btn hero-btn"
            whileHover={{ scale: 1.03 }}
          >
            View My Work
          </motion.a>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/bhumika_photo.jpg`}
            alt="Bhumika"
            className="hero-img"
            loading="lazy"
          />
        </motion.div>

      </div>
    </section>
  );
}
