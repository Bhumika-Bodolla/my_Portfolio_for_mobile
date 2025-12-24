import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">Bodolla Bhumika</div>

        {/* HAMBURGER ICON */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>

        {/* NAV LINKS */}
        <nav className={`links ${open ? "open" : ""}`}>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
          <a href="#timeline" onClick={() => setOpen(false)}>Timeline</a>
          <a href="#internships" onClick={() => setOpen(false)}>Experience</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#certificates" onClick={() => setOpen(false)}>Certificates</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>

          <button
            onClick={() => {
              setDark(!dark);
              setOpen(false);
            }}
            className="theme-btn"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}
