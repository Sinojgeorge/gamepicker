// Global interaction scripts for Game Picker
(function () {
  "use strict";

  // Add quick loading overlay for smoother page transitions.
  const overlay = document.createElement("div");
  overlay.className = "loading-overlay";
  overlay.innerHTML = '<div class="loader-ring" aria-hidden="true"></div><span class="visually-hidden">Loading</span>';
  document.body.appendChild(overlay);

  window.addEventListener("load", function () {
    overlay.classList.add("hidden");
  });

  // Navbar visual upgrade after scrolling.
  const navbar = document.querySelector(".gp-navbar");
  const updateNavbarState = function () {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  };
  updateNavbarState();
  window.addEventListener("scroll", updateNavbarState, { passive: true });

  // Auto-close mobile navbar when a navigation link is tapped.
  const navCollapse = document.querySelector("#mainNav");
  const navLinks = navCollapse ? navCollapse.querySelectorAll(".nav-link") : [];
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 992 && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Simple reveal-on-scroll effect.
  const revealItems = document.querySelectorAll(".reveal-on-scroll");
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });

  // Shared platform filter system for Reviews and Previews pages.
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const group = button.dataset.filterGroup;
      const selectedFilter = button.dataset.filter;

      document.querySelectorAll('.filter-btn[data-filter-group="' + group + '"]').forEach(function (btn) {
        btn.classList.toggle("active", btn === button);
      });

      document.querySelectorAll('.filter-item[data-filter-group="' + group + '"]').forEach(function (card) {
        const platform = card.dataset.platform;
        const shouldShow = selectedFilter === "all" || platform === selectedFilter;
        card.classList.toggle("d-none", !shouldShow);
      });
    });
  });
})();
