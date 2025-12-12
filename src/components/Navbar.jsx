import React from "react";

export default function Navbar({ dark, setDark }) {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">Bodolla Bhumika</div>
        <nav className="links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#timeline">Timeline</a>
          <a href="#internships">Experience</a>


          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>

          <a href="#contact">Contact</a>
          <button onClick={() => setDark(!dark)} className="theme-btn">
            {dark ? "Light" : "Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}
