import React, { useState } from "react";
import { ParallaxProvider } from "react-scroll-parallax";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import Internships from "./components/Internships";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles.css";


import ParticlesBackground from "./components/ParticlesBackground";

import { HashRouter as Router, Routes, Route } from 'react-router-dom';

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <ParallaxProvider>
      <div className={dark ? "theme-dark app" : "theme-light app"}>

        {/* ANIMATED BACKGROUND BLOBS */}
        <div className="animated-bg" aria-hidden>
          <div className="blob"></div>
          <div className="blob"></div>
          <div className="blob"></div>
        </div>

        {/* PARTICLES BACKGROUND */}
        <ParticlesBackground />

        {/* NAVBAR */}
        <Navbar dark={dark} setDark={setDark} />

        {/* MAIN SECTIONS */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Timeline />
          <Internships />
          <Projects />
          <Certificates />   {/* ⭐ NEW Certificates Section Added */}
          <Contact />
        </main>

        {/* FOOTER */}
        <Footer />
      </div>
    </ParallaxProvider>
  );
}
