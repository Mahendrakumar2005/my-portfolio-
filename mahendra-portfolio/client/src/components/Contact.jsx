import React, { useState } from "react";
import "./Contact.css";
import { useReveal } from "../hooks/useReveal";

const INIT = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm]     = useState(INIT);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [msg, setMsg]       = useState("");
  const titleRef = useReveal();

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setMsg(data.message);
        setForm(INIT);
      } else {
        setStatus("error");
        setMsg(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMsg("Could not reach the server. Please try again.");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow" />

      <div ref={titleRef} className="reveal contact-header">
        <div className="s-label" style={{ color: "var(--purple2)" }}>07 — Get in touch</div>
        <h2 className="contact-heading">
          Let's build<br />something <em>great.</em>
        </h2>
        <a className="contact-email-link" href="mailto:tmk042706@gmail.com">
          tmk042706@gmail.com
        </a>
      </div>

      {/* Contact Form */}
      <form className="contact-form reveal" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Your name</label>
            <input
              id="name" name="name" type="text"
              placeholder="Your name"
              value={form.name} onChange={handleChange} required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your email</label>
            <input
              id="email" name="email" type="email"
              placeholder="you@example.com"
              value={form.email} onChange={handleChange} required
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message" name="message" rows={5}
            placeholder="Tell me about your project or opportunity…"
            value={form.message} onChange={handleChange} required
          />
        </div>

        {status === "success" && <div className="form-feedback form-success">✓ {msg}</div>}
        {status === "error"   && <div className="form-feedback form-error">✕ {msg}</div>}

        <button className="form-submit" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message →"}
        </button>
      </form>

      <div className="contact-socials">
        <a className="soc-btn" href="https://www.linkedin.com/in/mahendra-thuraka/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a className="soc-btn" href="https://github.com/Mahendrakumar2005/Mahendra-" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a className="soc-btn" href="https://leetcode.com/yourusername/" target="_blank" rel="noreferrer">LeetCode ↗</a>
        <a className="soc-btn" href="tel:+919391605269">+91 93916 05269</a>
      </div>
    </section>
  );
}
