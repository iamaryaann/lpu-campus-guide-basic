# LPU Campus Guide — Basic HTML, CSS & JS Viva Guide

This project is built using **only basic HTML5, basic CSS3, and basic JavaScript** (just 3 code files: `index.html`, `style.css`, `script.js`) so every team member can explain the full code easily in a viva.

---

## 1. Files in This Project

| File | Purpose |
| :--- | :--- |
| `index.html` | Page structure (Navbar, Hero, Map, Block Finder, Mess Timings, Weekly Menu, Fee Calculator, Packing Checklist, Reviews, FAQs, Chatbox). |
| `style.css` | Styling using simple colors, Flexbox, Grid, Dark Mode (`body.dark-mode`), and a mobile `@media` query. |
| `script.js` | Basic JavaScript functions (`if/else`, `for` loops, arrays, objects, `document.getElementById()`, `document.createElement()`). |

---

## 2. Suggested Team Division (For 3–4 Members)

- **Member 1 — HTML Structure (`index.html`)**
  - Explain semantic tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<table>`, `<form>`, `<details>/<summary>`, `<footer>`.
  - Explain how `<iframe>` embeds Google Maps and how `onclick` / `onchange` / `onsubmit` call JavaScript functions.
- **Member 2 — CSS Styling & Layout (`style.css`)**
  - Explain **Flexbox** (`.navbar`, `.nav-links`) and **CSS Grid** (`.two-col`, `.three-col`, `.four-col`).
  - Explain **Responsive Design** using `@media (max-width: 768px)` and **Dark Mode** using `body.dark-mode`.
- **Member 3 — Time, Search, Menu & Fee Calculator (`script.js` §1–6)**
  - Explain `updateMessStatus()` using `new Date().getHours()` and `if / else if`.
  - Explain `filterBlocks()` using a `for` loop and `.includes()` to search the `blocks` array.
  - Explain `calculateFee()` adding Mess Fee + Room Fee and subtracting ₹10,000 if the checkbox is checked.
- **Member 4 — Checklist, Reviews & Chatbot (`script.js` §7–9)**
  - Explain `updateChecklist()` counting checked checkboxes with a `for` loop.
  - Explain `addReview(event)` using `event.preventDefault()` and `document.createElement()` to add a new review card dynamically.
  - Explain `sendChat(event)` matching keywords (`"menu"`, `"34"`, `"fee"`, `"ban"`) with `if / else if`.

---

## 3. Common Viva Questions & Easy Answers

1. **Q: Why did you use `event.preventDefault()` in `addReview` and `sendChat`?**
   - **A:** By default, submitting an HTML `<form>` reloads the page. `event.preventDefault()` stops the reload so JavaScript can update the page immediately.
2. **Q: Difference between `innerHTML` and `textContent`?**
   - **A:** `innerHTML` parses HTML tags, while `textContent` inserts plain text safely (so user comments in reviews/chat cannot inject HTML tags).
3. **Q: How does Dark Mode work?**
   - **A:** `toggleDarkMode()` runs `document.body.classList.toggle("dark-mode")`, and CSS rules under `body.dark-mode` change the background and text colors.
4. **Q: How does the Block Search work?**
   - **A:** On every keystroke (`onkeyup`), `filterBlocks()` loops through the `blocks` array with a `for` loop, checks `.includes(searchText)` and the selected category, and builds the matching cards.
