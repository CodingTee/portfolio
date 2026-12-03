/* ==========================================================================
   Interactive Controls: Theme Toggle, Mobile Nav, Lightbox, Filters, Copy, Reveal
   ========================================================================== */

(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("tyx-theme");
  // Default to Option A (Warm Paper Light) unless user explicitly saved dark
  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  } else {
    root.setAttribute("data-theme", "light");
  }

  function updateThemeIcon() {
    const isDark = root.getAttribute("data-theme") === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", isDark ? "Switch to warm light mode" : "Switch to quant dark mode");
      btn.title = isDark ? "Switch to Warm Editorial Light" : "Switch to Quant Dark Mode";
      btn.innerHTML = isDark
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateThemeIcon();

    // Theme toggle
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("tyx-theme", next);
        updateThemeIcon();
      });
    });

    // Mobile drawer toggle
    const menuBtn = document.querySelector("[data-menu-toggle]");
    const mobileNav = document.querySelector("[data-mobile-nav]");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    // Subtle scroll reveal
    const reveals = document.querySelectorAll("[data-reveal]");
    if (reveals.length && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("revealed"));
    }

    // Project category filter
    const filterButtons = document.querySelectorAll("[data-filter]");
    const projectCards = document.querySelectorAll("[data-category]");
    if (filterButtons.length && projectCards.length) {
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-filter");
          filterButtons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          projectCards.forEach((card) => {
            const cat = card.getAttribute("data-category");
            if (target === "all" || cat === target) {
              card.classList.remove("hidden");
            } else {
              card.classList.add("hidden");
            }
          });
        });
      });
    }

    // Copy to clipboard buttons
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.getAttribute("data-copy");
        const orig = btn.textContent;
        try {
          await navigator.clipboard.writeText(val);
          btn.textContent = "Copied!";
        } catch {
          btn.textContent = val;
        }
        setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      });
    });

    // Image Lightbox
    const zoomables = document.querySelectorAll("[data-zoom]");
    if (zoomables.length) {
      const overlay = document.createElement("div");
      overlay.className = "lightbox";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.innerHTML =
        '<button class="lightbox-close" aria-label="Close image preview">&times;</button>' +
        '<div class="lightbox-inner">' +
        '  <img class="lightbox-img" src="" alt="" />' +
        '  <div class="lightbox-caption"></div>' +
        "</div>";
      document.body.appendChild(overlay);

      const lbImg = overlay.querySelector(".lightbox-img");
      const lbCap = overlay.querySelector(".lightbox-caption");
      const lbClose = overlay.querySelector(".lightbox-close");

      const closeLightbox = () => overlay.classList.remove("open");

      zoomables.forEach((img) => {
        img.addEventListener("click", () => {
          lbImg.src = img.currentSrc || img.src;
          lbImg.alt = img.alt || "";
          lbCap.textContent = img.getAttribute("data-caption") || img.alt || "";
          overlay.classList.add("open");
        });
      });

      lbClose.addEventListener("click", closeLightbox);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.classList.contains("open")) closeLightbox();
      });
    }
  });
})();
