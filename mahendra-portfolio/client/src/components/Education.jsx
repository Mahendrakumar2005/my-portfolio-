import React from "react";
import "./Education.css";
import { useReveal } from "../hooks/useReveal";

const EDU = [
  { school: "Lovely Professional University", degree: "B.Tech — Computer Science & Engineering", place: "Jalandhar, Punjab",       score: "7.0",  unit: "CGPA",       period: "2023 — Present" },
  { school: "Narayana Junior College",         degree: "Intermediate",                            place: "Nellore, Andhra Pradesh", score: "70.5", unit: "Percentage",  period: "2021 — 2023"   },
  { school: "Ratnam School",                   degree: "Matriculation",                           place: "Nellore, Andhra Pradesh", score: "98.0", unit: "Percentage",  period: "2017 — 2021"   },
];

export default function Education() {
  const titleRef = useReveal();
  return (
    <section className="section edu-section" id="education">
      <div ref={titleRef} className="reveal">
        <div className="s-label">06 — Education</div>
        <h2 className="s-title">Academic <em>background</em></h2>
      </div>
      <div className="edu-list">
        {EDU.map((e, i) => {
          const rowRef = useReveal();
          return (
            <div className="edu-row reveal" key={i} ref={rowRef}>
              <div>
                <div className="edu-school">{e.school}</div>
                <div className="edu-deg">{e.degree}</div>
                <div className="edu-place">{e.place}</div>
              </div>
              <div className="edu-right">
                <div className="edu-score">{e.score}</div>
                <div className="edu-unit">{e.unit}</div>
                <div className="edu-period">{e.period}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
