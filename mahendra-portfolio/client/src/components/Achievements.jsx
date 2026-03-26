import React from "react";
import "./Achievements.css";
import { useReveal } from "../hooks/useReveal";

const ACHIEVEMENTS = [
  { icon: "🏆", title: "Event Manager — Inventix", sub: "Organized and coordinated multiple campus events, led team collaboration end-to-end.", date: "Nov 2024" },
  { icon: "⚡", title: "Coding Wise Hackathon",    sub: "Completed a 24-hour coding challenge and received recognition.",                    date: "Sep 2023" },
  { icon: "🥉", title: "Bronze Medal — English Olympiad", sub: "Secured third place in the competitive English Olympiad.",                  date: "Feb 2024" },
];

export default function Achievements() {
  const titleRef = useReveal();
  return (
    <section className="section ach-section" id="achievements">
      <div ref={titleRef} className="reveal">
        <div className="s-label">05 — Achievements</div>
        <h2 className="s-title">Notable <em>wins</em></h2>
      </div>
      <div className="ach-grid">
        {ACHIEVEMENTS.map((a, i) => {
          const ref = useReveal();
          return (
            <div className="ach-card reveal" key={i} ref={ref}>
              <div className="ach-icon-wrap">{a.icon}</div>
              <div className="ach-body">
                <div className="ach-title">{a.title}</div>
                <div className="ach-sub">{a.sub}</div>
              </div>
              <div className="ach-date">{a.date}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
