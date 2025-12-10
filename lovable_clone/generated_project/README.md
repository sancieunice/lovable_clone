# Landing Page Project

## Overview

A simple, responsive landing page built with **Vite**, vanilla JavaScript, and CSS. The project demonstrates best‑practice markup, accessibility features, and a clean folder structure that makes it easy to customise and extend.

---

## Prerequisites

- **Node.js** version **18** or newer
- **npm** (comes with Node)

---

## Installation & Development

```bash
# Install dependencies
npm install

# Start the Vite development server (hot‑module reloading)
npm run dev

# Build for production
npm run build
```

The `dev` script launches a local server (usually at `http://localhost:5173`). The `build` script generates an optimized bundle in the `dist/` folder, ready for deployment.

---

## Folder Structure

```
project-root/
├─ index.html          # Entry HTML file – includes the navigation, hero, features, etc.
├─ css/
│   └─ style.css       # Global stylesheet
├─ js/
│   └─ main.js         # JavaScript for navigation toggle and any interactive behaviour
├─ assets/
│   ├─ logo.png        # Company logo used in the header
│   └─ icons/          # SVG icons for social links, feature icons, etc.
├─ package.json        # npm scripts and Vite configuration
└─ README.md           # You are reading it!
```

- **`index.html`** – The only HTML file; all sections are placed here.
- **`css/`** – Keeps styling separate from markup.
- **`js/`** – Contains scripts referenced with `<script defer>`.
- **`assets/`** – Static media such as images and SVG icons.

---

## Customising the Site

### Navigation Links

The navigation menu lives inside the `<nav>` element in **`index.html`**:

```html
<ul id="nav-menu" class="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#services">Services</a></li>
    <li><a href="#contact">Contact</a></li>
</ul>
```

- Add, remove, or reorder `<li>` items to match your site map.
- Update the `href` values to point to the appropriate section IDs.
- The mobile toggle button (`.nav-toggle`) works automatically; no extra JavaScript is required.

### Hero Content

The hero section is the first visual block (`#home`). Edit the following elements to reflect your branding:

```html
<h1 id="hero-title">Your Catchy Headline</h1>
<p class="subheadline">A brief supporting statement.</p>
<a href="#services" class="cta-btn">Get Started</a>
```

- Change the headline, sub‑headline, and call‑to‑action text.
- Adjust the `href` on the button to scroll to a different section if desired.

### Feature & Service Icons

Each feature and service card contains a placeholder `<div class="icon-placeholder" aria‑hidden="true"></div>`.

1. Replace the placeholder with an `<img>` or inline SVG pointing to an icon in `assets/icons/`.
2. Example:
   ```html
   <img src="assets/icons/feature-1.svg" alt="" aria-hidden="true" class="feature-icon" />
   ```
   - Keep the `alt` empty and `aria-hidden="true"` because the icon is decorative; the surrounding heading (`<h3>`) already conveys the meaning.
3. Add or remove cards by copying the `<article class="feature-card">` block.

---

## Accessibility Notes

- **ARIA Roles** – Header (`role="banner"`), navigation (`aria-label`), sections (`role="region"` with `aria-labelledby`), and footer (`role="contentinfo"`).
- **Keyboard Navigation** – The navigation toggle button is focusable and uses `aria-controls`, `aria-expanded`, and proper labeling to inform assistive technologies.
- **Semantic HTML** – Use of `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>` ensures a logical document outline.
- **Form Labels** – All form controls have associated `<label>` elements for screen‑reader compatibility.
- **Color Contrast** – Ensure any custom colour changes meet WCAG AA contrast ratios (4.5:1 for normal text).

---

## License

[Insert License Here] – e.g., MIT, Apache‑2.0, or a custom license.

---

*This README references the npm scripts defined in `package.json` and follows the folder layout created in the project.*
