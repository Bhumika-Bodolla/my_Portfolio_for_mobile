import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticlesBackground() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: false },
        background: { color: "transparent" },
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" }, resize: true },
        },
        particles: {
          number: { value: 40, density: { enable: true, area: 800 } },
          color: { value: ["#B07EED", "#7C74FF", "#EA7CEC"] },
          shape: { type: "circle" },
          opacity: { value: 0.6, random: { enable: true, minimumValue: 0.2 } },
          size: { value: { min: 2, max: 6 } },
          links: { enable: true, distance: 120, opacity: 0.25, color: "#ffffff" },
          move: { enable: true, speed: 0.9, direction: "none", outModes: "out" }
        }
      }}
      style={{ position: "fixed", zIndex: -4, top: 0, left: 0, width: "100%", height: "100%" }}
    />
  );
}
