import React, { useEffect, useRef, useState } from "react";
import "./Hero.css";
import profileImg from "../assets/mahendra.jpeg.jpeg";

const ROLES = [
  "Full-Stack Developer",
  "MERN Stack Engineer",
  "Generative AI Builder",
  "React + Node.js Dev",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef(null);

  useEffect(() => {
    const current = ROLES[roleIndex];
    if (!deleting && displayed.length < current.length) {
      timeout.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 65);
    } else if (!deleting && displayed.length === current.length) {
      timeout.current = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout.current);
  }, [displayed, deleting, roleIndex]);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-circle" />
      <div className="hero-bg-line" />

      <div className="hero-inner">
        {/* Left — text */}
        <div className="hero-text">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            Full-Stack Developer · MERN · Gen AI
          </div>

          <h1 className="hero-headline">
            Building things<br />
            that <em>matter.</em>
          </h1>

          <div className="hero-typewriter">
            <span className="tw-label">I am a </span>
            <span className="tw-text">{displayed}</span>
            <span className="tw-cursor" />
          </div>

          <p className="hero-desc">
            Hi, I'm Mahendra — a Computer Science student at LPU crafting
            full-stack web experiences with the MERN stack and the power of
            Generative AI.
          </p>

          <div className="hero-chips">
            <span className="chip"><span className="chip-dot" />React · Node.js · MongoDB</span>
            <span className="chip"><span className="chip-dot" />Generative AI integration</span>
            <span className="chip"><span className="chip-dot" />Open to work &amp; internships</span>
          </div>

          <div className="hero-ctas">
            <a className="btn-primary" href="#projects">View Projects</a>
            <a className="btn-secondary" href="#contact">Get in Touch</a>
            <a className="btn-secondary" href="/resume.pdf" download>Download Resume</a>
          </div>
        </div>

        {/* Right — avatar */}
        <div className="hero-avatar-wrap">
          <div className="hero-avatar">
            <img src={profileImg} alt="Mahendra" className="avatar-img" />
          </div>
          <div className="avatar-ring avatar-ring--1" />
          <div className="avatar-ring avatar-ring--2" />
          <div className="avatar-badge">
            <span className="badge-dot" />
            Available for hire
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-track"><div className="scroll-thumb" /></div>
        scroll
      </div>
    </section>
  );
}
