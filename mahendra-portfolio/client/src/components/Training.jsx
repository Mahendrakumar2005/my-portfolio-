import React from "react";
import "./Training.css";
import { useReveal } from "../hooks/useReveal";

export default function Training() {
  const r1 = useReveal(), r2 = useReveal();
  return (
    <section className="section training-section" id="training">
      <div ref={r1} className="reveal">
        <div className="s-label">03 — Training</div>
        <h2 className="s-title">Industry <em>experience</em></h2>
      </div>
      <div className="train-card reveal" ref={r2}>
        <div className="train-left">
          <div className="t-org">W3 Grades</div>
          <div className="t-role">Summer Training · MERN Stack + Gen AI</div>
          <div className="t-period">Aug 2025 — Sep 2025</div>
          <span className="t-badge">Alumni Networking Website</span>
        </div>
        <div className="train-right">
          <div className="t-points">
            {[
              "Built full-stack apps with MERN (MongoDB, Express.js, React, Node.js) using scalable architecture.",
              "Integrated Generative AI features for intelligent automation, content generation, and enhanced user interactions.",
              "Solved industry-style coding problems, sharpening time and space complexity understanding.",
            ].map((pt, i) => (
              <div className="t-pt" key={i}>
                <div className="t-pt-dot" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
