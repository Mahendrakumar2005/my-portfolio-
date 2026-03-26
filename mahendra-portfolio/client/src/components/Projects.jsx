import React from "react";
import "./Projects.css";
import { useReveal } from "../hooks/useReveal";

const PROJECTS = [
  {
    num: "01", name: "Tutor Hive", date: "Nov – Dec 2025",
    desc: "MERN-stack platform with an AI assistant that streamlines land and asset discovery based on user preferences and budget. Integrated live property APIs with natural-language query processing for personalised recommendations.",
    tags: ["React.js","Node.js","MongoDB","Express","NLP"],
  },
  {
    num: "02", name: "Property Management Portal", date: "Mar – Apr 2024",
    desc: "AI-based assistant helping users find land and assets by location, preferences, and budget. Real-time data APIs paired with precise NLP matching enhanced user satisfaction and decision-making.",
    tags: ["PHP","TailwindCSS","APIs","NLP","HTML/CSS"],
  },
  {
    num: "03", name: "E-Commerce & Fashion Website", date: "Nov – Dec 2023",
    desc: "Responsive fashion apparel site with clean UI, smooth navigation, and structured product pages — home, listing, and detail views with consistent styling and optimised code quality.",
    tags: ["HTML","CSS","JavaScript"],
  },
];

export default function Projects() {
  const titleRef = useReveal();
  return (
    <section className="section projects-section" id="projects">
      <div ref={titleRef} className="reveal">
        <div className="s-label">02 — Projects</div>
        <h2 className="s-title">Things I've <em>built</em></h2>
      </div>
      <div className="proj-list">
        {PROJECTS.map((p) => {
          const rowRef = useReveal();
          return (
            <div className="proj-row reveal" key={p.num} ref={rowRef}>
              <div className="proj-n">{p.num}</div>
              <div className="proj-body">
                <div className="proj-name">{p.name}</div>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-tags">
                  {p.tags.map((t) => <span className="p-tag" key={t}>{t}</span>)}
                </div>
              </div>
              <div className="proj-meta">
                <div className="proj-date">{p.date}</div>
                <div className="proj-arrow">↗</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
