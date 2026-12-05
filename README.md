<div align="center">

<img src="docs/banner.gif" alt="Avijit Roy - Backend Developer animated banner" width="100%" />

<br/>


<br/><br/>

<img src="https://img.shields.io/badge/React-18-0b0f15?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
<img src="https://img.shields.io/badge/Tailwind_CSS-v4-0b0f15?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS" />
<img src="https://img.shields.io/badge/Vite-5-0b0f15?style=for-the-badge&logo=vite&logoColor=A78BFA" alt="Vite" />
<img src="https://img.shields.io/badge/GSAP-3-0b0f15?style=for-the-badge&logo=greensock&logoColor=3DDBB0" alt="GSAP" />
<img src="https://img.shields.io/badge/Open_to_work-3DDBB0?style=for-the-badge" alt="Open to work" />

<p>
  <a href="#-preview">Preview</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-tech-stack">Tech stack</a> ·
  <a href="#-getting-started">Getting started</a> ·
  <a href="#-roadmap">Roadmap</a> ·
  <a href="#-connect-with-me">Contact</a>
</p>

</div>

---

## 🎬 Preview

<div align="center">
  <img src="docs/preview.gif" alt="Scroll-through of the portfolio: hero, stack, projects, contact" width="92%" />
</div>

## ✨ About

This is my personal developer portfolio. It presents my skills, projects, education and contact details in a
polished, Framer-inspired interface, and it leans into my backend focus: the hero is a live
`GET /v1/developers/me` JSON response, every project is an "endpoint", and a request path scrolls across the page.

The public site is complete. I am extending it into a full-stack portfolio with a protected **admin dashboard** so
content can be updated without editing source code (see the [Roadmap](#-roadmap)).

## 🎨 Features

| | |
| --- | --- |
| 🧊 **Framer-style UI** | Floating glass nav, bento-grid layout, spotlight cards that follow the cursor, editorial serif accents. |
| 🧑‍💻 **API-themed hero** | A syntax-highlighted JSON "response" card, live Kolkata clock, stats and core stack tiles. |
| 🛤️ **Request-path marquee** | Request → Validation → Auth → Routes → Service → Cache → Database → Response, looping forever. |
| 🗂️ **Project showcase** | Backend / Frontend tabs, generated cover art per project, tech tags and Github / Live / Swagger links. |
| 🚀 **Boot-sequence loader** | A terminal-style preloader (counter, log lines) and a curtain lift that hands off to the hero entrance. |
| 🧈 **Buttery smooth scroll** | Lenis inertial scrolling wired into GSAP ScrollTrigger, with glide-to-section navigation and a scroll progress bar. |
| 🧲 **Micro-interactions** | Magnetic buttons, rolling hover text, 3D card tilt, a trailing cursor with "Explore" labels, and a sliding tab indicator. |
| 🔤 **Masked text reveals** | Headings slide up word by word out of a mask; counters tick up; the education timeline draws itself on scroll. |
| 🌊 **Velocity marquee** | Giant tech-name rows whose speed and direction follow how fast and which way you scroll. |
| 🪄 **Parallax and depth** | Mouse-parallax glows, scroll-scrubbed project covers, and an oversized footer wordmark that rises into place. |
| ♿ **Motion-safe** | Every animation respects `prefers-reduced-motion`; custom cursor and tilt only run on fine pointers. |
| 📱 **Fully responsive** | Designed mobile-first and checked from 390 px phones to wide desktops. |
| 📋 **One-click contact** | Mailto button, copy-email button and phone / GitHub / LinkedIn cards. |
| ⚡ **Lightweight** | About 8 kB of gzipped CSS and about 100 kB of gzipped JS. No UI kit, no runtime CSS-in-JS. |

## 🧰 Tech stack

**This portfolio**

| Technology | Purpose |
| --- | --- |
| ![React](https://img.shields.io/badge/-React_18-20232A?logo=react&logoColor=61DAFB) | Component-based UI |
| ![Tailwind](https://img.shields.io/badge/-Tailwind_CSS_v4-0f172a?logo=tailwindcss&logoColor=38BDF8) | Utility-first styling, design tokens in `@theme` |
| ![Vite](https://img.shields.io/badge/-Vite-1e1b4b?logo=vite&logoColor=A78BFA) | Dev server and production build |
| ![GSAP](https://img.shields.io/badge/-GSAP_+_ScrollTrigger-0b2a22?logo=greensock&logoColor=3DDBB0) | Animation and scroll effects |
| ![Lenis](https://img.shields.io/badge/-Lenis-111827?logoColor=white) | Inertial smooth scrolling |

**Planned backend (admin dashboard)**

| Technology | Purpose |
| --- | --- |
| ![Node.js](https://img.shields.io/badge/-Node.js-1a2e1a?logo=nodedotjs&logoColor=5FA04E) ![Express](https://img.shields.io/badge/-Express-222?logo=express&logoColor=white) | REST API server |
| ![MongoDB](https://img.shields.io/badge/-MongoDB-0b2a1b?logo=mongodb&logoColor=47A248) ![Mongoose](https://img.shields.io/badge/-Mongoose-3a0d0d?logoColor=white) | Data storage and schema modelling |
| ![JWT](https://img.shields.io/badge/-JWT_+_bcrypt-2a1033?logo=jsonwebtokens&logoColor=D63AFF) | Authentication and password hashing |

## 🗺️ Architecture

```mermaid
flowchart TD
    V([Public visitors]) --> P[Portfolio]
    P --> S[Skills]
    P --> PR[Projects]
    P --> E[Experience]
    P -->|Dashboard button| L[Admin login]
    L -->|JWT auth| D[Admin dashboard]
    D -->|Protected REST APIs| X[Express server]
    X --> M[(MongoDB)]
    M --> PC[Project collection]
    M --> EC[Experience collection]
    PC --> U([Updated portfolio])
    EC --> U
```

**How it works**

1. Visitors open the public portfolio and explore my profile.
2. The portfolio reads project and experience data (today from `src/data/portfolio.js`, later from the API).
3. An administrator signs in and receives a JWT.
4. The dashboard calls protected REST endpoints that validate authentication and authorization.
5. Changes are stored in MongoDB and show up on the public site.

## 📁 Project structure

```text
avijitroy-portfolio/
├── docs/                    # README media (banner.gif, preview.gif)
├── public/images/           # logo and favicon
├── src/
│   ├── components/
│   │   ├── Navbar/  Hero/  RequestPath/  Stack/  TechMarquee/
│   │   ├── Projects/  Education/  Experience/
│   │   ├── Contact/  Footer/
│   │   └── ui/              # Loader, Cursor, ScrollProgress, Magnetic, Roll,
│   │                        # SplitWords, Card (spotlight + tilt), SectionHead, Icons
│   ├── data/portfolio.js    # all content lives here
│   ├── hooks/useReveal.js   # scroll-reveal hook
│   ├── lib/gsap.js          # GSAP plugin registration
│   ├── lib/lenis.js         # smooth-scroll setup (synced with ScrollTrigger)
│   ├── lib/intro.js         # loader -> page entrance hand-off
│   ├── index.css            # Tailwind import + @theme design tokens
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js           # React + @tailwindcss/vite
└── package.json
```

> 💡 **Editing content:** change your name, skills, projects, education and contact details in
> [`src/data/portfolio.js`](src/data/portfolio.js). No component edits are needed.

## 🎛️ Customising the design

The design tokens (colours, fonts, animations) are defined once in [`src/index.css`](src/index.css):

```css
@theme {
  --color-accent:   #3ddbb0;   /* emerald */
  --color-accent-2: #38bdf8;   /* sky     */
  --font-display:   "Bricolage Grotesque", sans-serif;
  --font-serif:     "Instrument Serif", serif;
}
```

Change a token and the whole site follows, including utilities such as `text-accent`, `bg-accent/20` and `border-line`.

## 🚀 Getting started

**Prerequisites:** Node.js 18 or newer.

```bash
# 1. Clone
git clone https://github.com/developeravijit/avijitroy-portfolio.git
cd avijitroy-portfolio

# 2. Install
npm install

# 3. Run locally  ->  http://localhost:5173
npm run dev

# 4. Build for production
npm run build
npm run preview
```

## 🛣️ Roadmap

- [x] Public portfolio (hero, stack, projects, education, contact)
- [x] Responsive, Framer-style redesign with Tailwind CSS
- [x] GSAP scroll and entrance animations
- [x] Framer-style motion layer: loader, smooth scroll, cursor, magnetic buttons, parallax
- [ ] Experience section (component is ready, currently hidden)
- [ ] Express + MongoDB REST API for projects and experience
- [ ] JWT admin login and protected routes
- [ ] Dashboard: add, edit and delete projects and experience
- [ ] Render portfolio content from the database

## 📚 What this project demonstrates

- Component-based React architecture and a data-driven UI
- Utility-first CSS with Tailwind v4 design tokens
- GSAP, ScrollTrigger and Lenis integrated with React hooks, with reduced-motion fallbacks
- RESTful API design, CRUD, authentication and authorization (backend phase)
- Client-server integration between React and Express

## 🤝 Connect with me

I am a **Backend Developer** specialising in **Node.js and Express.js**, interested in scalable applications,
RESTful APIs, database-driven systems and secure backend architecture. I am open to Backend Developer roles,
technical collaborations and learning new technologies.

<div align="center">

<a href="mailto:roysidharth1996@gmail.com"><img src="https://img.shields.io/badge/Email-roysidharth1996@gmail.com-0b0f15?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
<a href="https://github.com/developeravijit"><img src="https://img.shields.io/badge/GitHub-developeravijit-0b0f15?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
<a href="https://www.linkedin.com/in/avijit-roy-22a21a164"><img src="https://img.shields.io/badge/LinkedIn-Avijit_Roy-0b0f15?style=for-the-badge&logo=linkedin&logoColor=38BDF8" alt="LinkedIn" /></a>
<a href="tel:+918910806300"><img src="https://img.shields.io/badge/Call-%2B91_89108_06300-0b0f15?style=for-the-badge&logo=googlephone&logoColor=3DDBB0" alt="Call" /></a>

<br/><br/>

<sub>Built with React, Tailwind CSS and a passion for backend development.</sub>

</div>