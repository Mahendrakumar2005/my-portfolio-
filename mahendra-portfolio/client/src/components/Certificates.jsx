import React from "react";
import "./Certificates.css";
import { useReveal } from "../hooks/useReveal";

const CERTS = [
  { issuer: "1Stop.ai",     name: "Web Development Back-end & Front-end",               date: "Jun 2025" },
  { issuer: "W3 Grades",    name: "FLAMES' 25 Full Stack (MERN) with Gen AI",            date: "Aug 2025" },
  { issuer: "Online",       name: "Build Generative AI Apps & Solutions with No-Code Tools", date: "Jul 2024" },
  { issuer: "Online",       name: "Master Generative AI & Tools (ChatGPT & more)",       date: "Mar 2024" },
  { issuer: "freeCodeCamp", name: "Responsive Web Design",                               date: "Apr 2023" },
];

export default function Certificates() {
  const titleRef = useReveal();
  return (
    <section className="section certs-section" id="certificates">
      <div ref={titleRef} className="reveal">
        <div className="s-label">04 — Certificates</div>
        <h2 className="s-title">My <em>credentials</em></h2>
      </div>
      <div className="certs-grid">
        {CERTS.map((c, i) => {
          const cardRef = useReveal();
          return (
            <div className={`cert-card reveal reveal-d${(i % 3) + 1}`} key={i} ref={cardRef}>
              <div className="cert-dot" />
              <div className="cert-issuer">{c.issuer}</div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-date">{c.date}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
