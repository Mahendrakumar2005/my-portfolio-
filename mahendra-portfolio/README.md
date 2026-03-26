# tmk — Portfolio

A full-stack portfolio built with **React** (frontend) + **Node.js / Express** (backend contact form).

---

## 📁 Folder Structure

```
mahendra-portfolio/
├── package.json          ← root (runs both together)
├── server/
│   ├── index.js          ← Express API (contact form endpoint)
│   └── package.json
└── client/
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── index.js
        ├── index.css
        ├── hooks/
        │   └── useReveal.js
        └── components/
            ├── Navbar.jsx / .css
            ├── Hero.jsx / .css       ← typewriter + avatar
            ├── About.jsx / .css
            ├── Skills.jsx / .css
            ├── Projects.jsx / .css
            ├── Training.jsx / .css
            ├── Certificates.jsx / .css
            ├── Achievements.jsx / .css
            ├── Education.jsx / .css
            ├── Contact.jsx / .css    ← form → Node.js API
            └── Footer.jsx / .css
```

---

## 🚀 Getting Started

### 1. Install all dependencies

```bash
# From the root folder
npm run install-all
```

### 2. (Optional) Set up email for the contact form

In `server/index.js`, replace:
```js
user: process.env.EMAIL_USER || "your-email@gmail.com",
pass: process.env.EMAIL_PASS || "your-app-password",
```

Or create a `server/.env` file:
```
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-gmail-app-password
```

> To get a Gmail App Password: Google Account → Security → 2FA → App Passwords

### 3. Run in development

```bash
npm run dev
```

This starts:
- **React** at `http://localhost:3000`
- **Node.js server** at `http://localhost:5000`

---

## 🔧 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Run both frontend + backend |
| `npm run client` | React only |
| `npm run server` | Node.js only |
| `npm run install-all` | Install all dependencies |

---

## 🎨 Tech Stack

- **Frontend**: React 18, CSS Modules, Cormorant Garamond + DM Sans fonts
- **Backend**: Node.js, Express, Nodemailer
- **Theme**: Earthy warm (cream, terracotta, brown) + Electric purple accents

---

Built with ❤️ for tmk
