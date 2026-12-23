/**
 * AI Smart Shopping Assistant — Foundation Script
 * Handles basic UI interactions for the welcome page.
 */

(() => {
  "use strict";

  const initFooterYear = () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  };

  const initHeaderScrollState = () => {
    const header = document.getElementById("site-header");
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  };

  const initMobileMenu = () => {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      nav.classList.toggle("is-open", !isExpanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  };

  const initStatusCheck = () => {
    const button = document.getElementById("get-started-btn");
    const banner = document.getElementById("status-banner");
    if (!button || !banner) return;

    button.addEventListener("click", () => {
      banner.textContent =
        "Foundation ready: HTML, CSS, and JavaScript are connected. Assistant features will be added in upcoming milestones.";
      banner.hidden = false;
    });
  };

  const init = () => {
    initFooterYear();
    initHeaderScrollState();
    initMobileMenu();
    initStatusCheck();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
