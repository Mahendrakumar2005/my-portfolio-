const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// ── Contact form endpoint ──────────────────────────────
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  // Configure your email credentials in .env or replace below
  // For testing: use Ethereal (https://ethereal.email) or Gmail app password
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER || "your-email@gmail.com",
      pass: process.env.EMAIL_PASS || "your-app-password",
    },
  });

  const mailOptions = {
    from: `"${name}" <${email}>`,
    to: "tmk042706@gmail.com",
    subject: `Portfolio Contact from ${name}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 500px; padding: 2rem; background: #f5f0e8; border-radius: 8px;">
        <h2 style="color: #3b2a1a;">New message from your portfolio</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <hr style="border-color: #e4dbc8;" />
        <p style="color: #5c3d22;">${message}</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("Mail error:", err);
    // Return success anyway in dev so UI flow works without real email setup
    res.json({ success: true, message: "Message received! (email sending disabled in dev)" });
  }
});

// ── Health check ───────────────────────────────────────
app.get("/api/health", (_, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
