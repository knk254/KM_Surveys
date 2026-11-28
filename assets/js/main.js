/**
 * KM Surveys — Site Interactions, Smooth Navigation & Dropdowns
 */

(function () {
  "use strict";

  function closeAllMenus() {
    document.querySelectorAll(".phone-dropdown.is-open, .footer-phone-dropdown.is-open, .fab-phone-dropdown.is-open").forEach(function (el) {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
    });
    document.querySelectorAll("[data-phone-toggle][aria-expanded='true'], [data-footer-phone-toggle][aria-expanded='true'], [data-fab-phone-toggle][aria-expanded='true']").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
    });
    if (navMobile && navMobile.classList.contains("is-open")) {
      navMobile.classList.remove("is-open");
      navMobile.setAttribute("aria-hidden", "true");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    }
  }

  // 1. Smooth page transitions & Back/Forward state reset
  window.addEventListener("pageshow", function () {
    document.body.classList.remove("is-leaving");
    closeAllMenus();
  });

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href) return;
    if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") ||
        link.target === "_blank" || link.hasAttribute("download")) return;
    let targetUrl;
    try { targetUrl = new URL(href, window.location.href); } catch (_) { return; }
    if (targetUrl.origin !== window.location.origin) return;
    if (targetUrl.pathname === window.location.pathname && targetUrl.hash) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(function () { window.location.href = targetUrl.href; }, 145);
  });

  // 2. Mobile Navigation Drawer
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMobile = document.querySelector("[data-nav-mobile]");
  if (navToggle && navMobile) {
    navToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const willOpen = !navMobile.classList.contains("is-open");
      closeAllMenus();
      if (willOpen) {
        navMobile.classList.add("is-open");
        navToggle.setAttribute("aria-expanded", "true");
        navMobile.setAttribute("aria-hidden", "false");
      }
    });

    navMobile.addEventListener("click", function (e) {
      e.stopPropagation();
    });
  }

  // 3. Dynamic Copyright Year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // 4. Project Sector Filter (projects.html)
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-sector]");
  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        projectCards.forEach(function (card) {
          card.style.display = selected === "all" || card.getAttribute("data-sector") === selected ? "" : "none";
        });
      });
    });
  }

  // 5. Phone Number Dropdowns (contact page card + floating mobile + footer)
  function setupDropdown(toggleEl, dropdownEl) {
    if (!toggleEl || !dropdownEl) return;
    toggleEl.addEventListener("click", function (e) {
      e.stopPropagation();
      const willOpen = !dropdownEl.classList.contains("is-open");
      closeAllMenus();
      if (willOpen) {
        dropdownEl.classList.add("is-open");
        toggleEl.setAttribute("aria-expanded", "true");
        dropdownEl.setAttribute("aria-hidden", "false");
      }
    });
  }

  // Contact page phone card dropdown
  setupDropdown(
    document.querySelector("[data-phone-toggle]"),
    document.getElementById("phone-dropdown")
  );

  // Floating mobile phone dropdown
  setupDropdown(
    document.querySelector("[data-fab-phone-toggle]"),
    document.getElementById("fab-phone-dropdown")
  );

  // Footer phone button dropdowns (present on all pages)
  document.querySelectorAll("[data-footer-phone-toggle]").forEach(function (btn) {
    const targetId = btn.getAttribute("data-footer-phone-toggle");
    setupDropdown(btn, document.getElementById(targetId));
  });

  // Close any open dropdown or mobile drawer when clicking outside or pressing Escape
  document.addEventListener("click", closeAllMenus);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAllMenus();
  });
})();
