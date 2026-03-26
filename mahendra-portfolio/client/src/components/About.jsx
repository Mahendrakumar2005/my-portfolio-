import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-strip">
      <div className="about-inner">
        <p className="about-quote">
          "Code is my craft — I build{" "}
          <span>intelligent</span>, user-first web experiences from the ground up."
        </p>
        <div className="about-stats">
          {[
            { num: "3+", label: "Projects" },
            { num: "5",  label: "Certs"    },
            { num: "7.0",label: "CGPA"     },
          ].map((s) => (
            <div className="a-stat" key={s.label}>
              <div className="a-num">{s.num}</div>
              <div className="a-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
