# LPU Campus Guide — Team Viva Presentation Guide

This project recreates the **LPU Campus Guide** web application using **only basic HTML5, CSS3, and Vanilla JavaScript** (no backend server, no Node.js, and no external JS frameworks required).

---

## 1. Project File Structure

| File | Role | Easy Explanation for Viva |
| :--- | :--- | :--- |
| `index.html` | Main Web Page | Contains all 13 semantic sections (Navbar, Hero, Campus Map, Block Finder, Mess Timings, Weekly Menu, Fee Estimator, Reviews, Checklist, FAQs, Footer, LPU Buddy). |
| `admin.html` | Admin Dashboard | Passcode-protected (`lpu2026`) page to update weekly menus, change fee rates, reply to student questions, and delete reviews. |
| `style.css` | Styling & Theme | Uses CSS Variables (`:root` and `[data-theme="dark"]`), Flexbox, CSS Grid, and `@media` queries for mobile responsiveness. |
| `data.js` | Data Layer | Stores all campus blocks, weekly menus, fee plans, hostel rooms, and `localStorage` helper functions (`loadAppData`, `saveAppData`). |
| `script.js` | Application Logic | Handles live IST time calculation, search/filter, fee calculation, form submissions, checklist progress, and the rule-based LPU Buddy chatbot. |

---

## 2. Suggested Team Division (For 3–4 Members)

- **Member 1 — Structure & Styling (`index.html` & `style.css`)**
  - Explain semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<details>`, `<footer>`).
  - Explain **CSS Grid** (card layouts), **Flexbox** (navbar, alignment), **Responsive Design** (`@media (max-width: 980px)` and `640px`), and **Dark Mode** using `data-theme="dark"` CSS variables.
- **Member 2 — Navigation, Live IST Clock & Block Finder (`script.js` §1–4)**
  - Explain `new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })` for calculating live IST dining status (`Open now` vs `Next meal`).
  - Explain `Array.filter()` and `Array.map()` for searching 16 campus blocks in real time by name, gate, or category.
- **Member 3 — Weekly Menu, Meal Poll & Fee Estimator (`data.js` & `script.js` §5–6)**
  - Explain how `data.js` separates data from UI logic.
  - Explain how the Budget Estimator adds `Mess Fee + Room Fee` and subtracts the `₹10,000` Early Decision Benefit when checked, formatting output in Indian Rupees with `toLocaleString("en-IN")`.
- **Member 4 — Reviews, Checklist, LPU Buddy & Admin Panel (`script.js` §7–10 & `admin.html`)**
  - Explain `localStorage.getItem()` / `localStorage.setItem()` with `JSON.stringify()` and `JSON.parse()` to persist reviews, packing checklist ticks, poll votes, and admin updates without a database.
  - Explain how `admin.html` shares the exact same `localStorage` key (`lpu_campus_guide_basic_v1`) as `index.html`.

---

## 3. Common Viva Questions & Short Answers

1. **Q: How does data persist without a backend database?**
   - **A:** We use the browser's **Web Storage API (`localStorage`)**. Objects are converted to JSON strings using `JSON.stringify()` when saving and converted back with `JSON.parse()` when loading.

2. **Q: How does Dark Mode work?**
   - **A:** All colors are defined as CSS variables in `:root`. Clicking the theme button sets `data-theme="dark"` on `<html>`, which overrides those CSS variables, and saves the choice in `localStorage`.

3. **Q: How does the Block Search work without reloading the page?**
   - **A:** We attach an `input` event listener to the search box. Every keystroke runs `CAMPUS_BLOCKS.filter(...)` and updates `blocksGrid.innerHTML` dynamically via the DOM.

4. **Q: How does the "Ask LPU Buddy" chatbot work without an AI API?**
   - **A:** It uses **keyword/pattern matching** (`RegExp.test()`) in JavaScript. Based on keywords like `dinner`, `block 34`, `fee`, or `banned`, it reads live data from `appData` / `CAMPUS_BLOCKS` and formats an instant reply.

5. **Q: How do you prevent XSS (HTML injection) in student reviews and questions?**
   - **A:** Our `escapeHTML()` helper in `data.js` assigns user input to `div.textContent` and reads `div.innerHTML`, automatically escaping `<`, `>`, and `&` before rendering.

6. **Q: Why did you separate `data.js` from `script.js`?**
   - **A:** Separating data from logic keeps the code clean, modular, and easy to maintain—both `index.html` and `admin.html` reuse the same `data.js` file.
