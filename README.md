# Ayush Awasthi — Portfolio

A layered, interactive developer portfolio built with React, Vite, Tailwind
CSS, GSAP (ScrollTrigger) and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

> Note: this project was written in a sandboxed environment without
> internet access, so `npm install` has not been run or verified here.
> The code is complete and self-contained — running `npm install` on your
> machine will pull in React, Vite, Tailwind, GSAP, Framer Motion and
> lucide-react as listed in `package.json`. If you hit a version-resolution
> issue, delete `package-lock.json` (if one gets generated) and reinstall.

## Folder structure

```
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx              # React root
    ├── App.jsx                # Composes loader, cursor, navbar, sections
    ├── index.css               # Tailwind layers + custom utilities
    ├── components/
    │   ├── Navbar.jsx
    │   ├── MagneticButton.jsx
    │   ├── CustomCursor.jsx
    │   ├── Loader.jsx
    │   ├── SectionHeading.jsx
    │   └── FloatingOrbs.jsx
    ├── sections/
    │   ├── Hero.jsx
    │   ├── About.jsx
    │   ├── Skills.jsx
    │   ├── Projects.jsx
    │   ├── Experience.jsx
    │   ├── Contact.jsx
    │   └── Footer.jsx
    ├── data/
    │   ├── skills.js
    │   ├── projects.js
    │   └── experience.js
    └── animations/
        ├── useMousePosition.js
        ├── useMagnetic.js
        └── scrollAnimations.js
```

## What's inside

- **Hero** — layered floating glass cards with mouse-parallax (Framer Motion
  springs), staggered GSAP entrance animation for the name/typography.
- **About** — stats + education/background cards (CSE current, Mechanical
  Engineering diploma background), scroll-revealed with GSAP.
- **Skills** — four grouped cards (Frontend / Backend / Programming / Tools)
  with 3D tilt-on-hover and animated progress bars.
- **Projects** — Haven-Co (MERN hotel management) and LurnovaX (AI learning
  platform) as large layered interactive cards with hover-scale mockups.
- **Experience** — vertical scroll-triggered timeline for training,
  workshops, internships and certifications.
- **Contact** — floating-label animated form + social links, magnetic submit
  button.
- **Global** — custom cursor (disabled on touch devices), magnetic buttons,
  glassmorphism cards, gradient glow accents, responsive down to mobile.

## Customizing content

All copy lives in `src/data/*.js` (skills, projects, experience) and inline
in `Hero.jsx`, `About.jsx`, `Contact.jsx` — update those to change names,
links, project details, or timeline entries. Replace the placeholder
email/GitHub/LinkedIn links in `Contact.jsx` and `Footer.jsx` with your own.
