import React from "react";
import "./Skills.css";
import { useReveal } from "../hooks/useReveal";

const SKILLS = [
  { icon: "✦", cat: "Languages",       name: "Code",  pills: ["Python","JavaScript","Java","Node","SQL","PHP"] },
  { icon: "◈", cat: "Frameworks",      name: "Build", pills: ["React.js","Node.js","Express","Bootstrap","Tailwind"] },
  { icon: "⬡", cat: "Tools",           name: "Ship",  pills: ["Git","GitHub","VS Code","MongoDB"] },
  { icon: "❋", cat: "Soft Skills",     name: "Lead",  pills: ["Leadership","Problem Solving","Communication","Detail Focus"] },
];

export default function Skills() {
  const ref = useReveal();
  return (
    <section className="section skills-section" id="skills">
      <div ref={ref} className="reveal">
        <div className="s-label">01 — Skills</div>
        <h2 className="s-title">What I <em>work with</em></h2>
      </div>
      <div className="skills-wrap reveal" ref={useReveal()}>
        {SKILLS.map((s) => (
          <div className="sk-card" key={s.name}>
            <div className="sk-icon">{s.icon}</div>
            <div className="sk-cat">{s.cat}</div>
            <div className="sk-name">{s.name}</div>
            <div className="sk-pills">
              {s.pills.map((p) => <span className="sk-pill" key={p}>{p}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
