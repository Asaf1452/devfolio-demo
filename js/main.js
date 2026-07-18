/* ═══════════════════════════════════════════════════════════════════
   DEVFOLIO — main.js
   Theme toggle · mobile menu · typing effect · scroll reveal
   ═══════════════════════════════════════════════════════════════════ */

/* ── EDIT №A — The phrases the hero "terminal" types out ──────────── */
const TYPED_PHRASES = [
  "full-stack developer",
  "python & java programmer",
  "sql wrangler",
  "builder of useful things",
];

/* ── Theme toggle (remembers choice in localStorage) ──────────────── */
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("devfolio-theme");
if (savedTheme) root.dataset.theme = savedTheme;

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("devfolio-theme", next);
});

/* ── Mobile menu ──────────────────────────────────────────────────── */
const burger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});

/* Close the menu after tapping a link */
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
});

/* ── Typing effect ────────────────────────────────────────────────── */
const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  typedEl.textContent = TYPED_PHRASES[0];
} else {
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const phrase = TYPED_PHRASES[phraseIndex];

    if (!deleting) {
      charIndex++;
      typedEl.textContent = phrase.slice(0, charIndex);
      if (charIndex === phrase.length) {
        deleting = true;
        setTimeout(tick, 1800); // pause on the full phrase
        return;
      }
      setTimeout(tick, 65);
    } else {
      charIndex--;
      typedEl.textContent = phrase.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % TYPED_PHRASES.length;
      }
      setTimeout(tick, 35);
    }
  }
  tick();
}

/* ── Scroll reveal ────────────────────────────────────────────────── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
