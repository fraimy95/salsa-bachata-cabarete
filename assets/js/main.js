/*
  Main JavaScript for Solara Premium Theme
  Handles: loader, mobile menu, dark mode, sticky nav, FAQ, forms and back-to-top.
*/

(function () {
  "use strict";

  const body = document.body;
  const loader = document.querySelector("[data-loader]");
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const backToTop = document.querySelector("[data-back-to-top]");

  // Initial loader
  window.addEventListener("load", () => {
    if (loader) {
      setTimeout(() => loader.classList.add("is-hidden"), 350);
    }
  });

  // Mobile menu
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      body.classList.toggle("no-scroll", isOpen);
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        body.classList.remove("no-scroll");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      });
    });
  }

  // Theme toggle with localStorage
  const storedTheme = localStorage.getItem("solara-theme");
  if (storedTheme) {
    document.documentElement.setAttribute("data-theme", storedTheme);
  }

  const updateThemeIcon = () => {
    if (!themeToggle) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggle.innerHTML = isDark
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
  };

  updateThemeIcon();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";

      if (nextTheme === "light") {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("solara-theme", "light");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("solara-theme", "dark");
      }

      updateThemeIcon();
    });
  }

  // Sticky nav + back-to-top
  const onScroll = () => {
    const scrolled = window.scrollY > 24;
    if (header) header.classList.toggle("is-scrolled", scrolled);
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 600);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // FAQ accordion
  document.querySelectorAll("[data-faq-item]").forEach((item) => {
    const question = item.querySelector("[data-faq-question]");
    if (!question) return;

    question.addEventListener("click", () => {
      const list = item.parentElement;
      const isOpen = item.classList.contains("is-open");

      if (list && list.hasAttribute("data-faq-single")) {
        list.querySelectorAll("[data-faq-item]").forEach((other) => {
          other.classList.remove("is-open");
          const btn = other.querySelector("[data-faq-question]");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
      }

      item.classList.toggle("is-open", !isOpen);
      question.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // Demo forms
  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = form.querySelector("[data-form-message]");
      if (message) {
        message.textContent = "Demo enviado. Conecta este formulario con tu proveedor favorito.";
      } else {
        alert("Formulario demo. Conecta este formulario con tu proveedor favorito.");
      }
      form.reset();
    });
  });

  // Active nav based on current page
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav-menu] a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    if (href.endsWith(currentPath)) link.classList.add("active");
  });
})();
