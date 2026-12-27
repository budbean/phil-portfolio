document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("primary-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Hero Slide-Up Animation (triggers immediately on page load)
  const heroItems = document.querySelectorAll(".hero-slide-up");
  if (heroItems.length) {
    requestAnimationFrame(() => {
      heroItems.forEach((el) => el.classList.add("is-visible"));
    });
  }

  // 3. Image Fade-In on Load (with IntersectionObserver for below-the-fold)
  const fadeItems = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
    );

    fadeItems.forEach((el) => observer.observe(el));
  } else {
    fadeItems.forEach((el) => el.classList.add("is-visible"));
  }
});