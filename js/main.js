"use strict";

// Mobile menu
const nav = document.getElementById("nav");
const menuToggle = document.querySelector(".menu-toggle");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

// Underline the menu link of the section in view
const links = new Map([...nav.querySelectorAll('a[href^="#"]')].map(a => [a.hash.slice(1), a]));
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    links.get(entry.target.id)?.classList.toggle("is-current", entry.isIntersecting);
  }
}, { rootMargin: "-45% 0px -55% 0px" });
document.querySelectorAll("main > section").forEach(section => observer.observe(section));

// Case studies. The browser handles Escape and keyboard focus for <dialog>.
document.querySelectorAll("[data-dialog]").forEach(button => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.dialog);
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector("h2").focus({ preventScroll: true });
  });
});
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close(); // click on the backdrop
  });
});
