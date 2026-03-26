import React, { useEffect, useState } from "react";
import "./Navbar.css";

const links = ["Skills", "Projects", "Training", "Education", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="nav-logo">
        <span>tmk</span>
      </div>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`}>{l}</a>
          </li>
        ))}
      </ul>
      <a className="nav-btn" href="mailto:tmk042706@gmail.com">
        Hire me
      </a>
    </nav>
  );
}
