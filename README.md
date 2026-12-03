# Avijit Roy | Backend Developer Portfolio

React 18 + Vite, animated with GSAP (core, ScrollTrigger and `@gsap/react`).

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

Deploy the `dist/` folder to Vercel, Netlify or GitHub Pages.

## Structure

```
src/
  main.jsx               entry, loads global styles
  App.jsx                page composition
  data/portfolio.js      ALL content: edit this file to update the site
  lib/gsap.js            registers GSAP plugins once
  hooks/useReveal.js     scroll-reveal hook used by every section
  styles/
    variables.css        colour, type and spacing tokens
    base.css             reset, layout helpers, buttons, cards
  components/
    Navbar/  Hero/  RequestPath/  Stack/
    Experience/  Projects/  Education/  Contact/  Footer/
      each folder holds Component.jsx + Component.css
```

## Before you send it to recruiters

Open `src/data/portfolio.js` and replace everything in `[brackets]` and the placeholder
links (GitHub, LinkedIn, email, phone, project repos, API docs). Replace the sample roles and
projects with your own real work, and fill in real numbers only.

## Animation

- Hero: staggered word reveal, code card line-by-line, drifting glow, blinking cursor
- Request path: a highlight travels through each stage on a loop
- Sections: ScrollTrigger batch reveal via `useReveal`
- Navbar: blur and border appear after scrolling
- All motion is skipped when the visitor has "reduce motion" enabled
