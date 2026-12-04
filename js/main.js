// ===========================
//        Toggle Buttons
// =========================

function toggleAriaExpanded(btn) {
  const isExpanded = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", !isExpanded);
}

const toggles = document.querySelectorAll("[aria-expanded]");

toggles.forEach((btn) => {
  btn.addEventListener("click", () => toggleAriaExpanded(btn));
});

// ===========================
//        Mobile Menu
// =========================
const hamburgerBtn = document.querySelector('[aria-controls="primary-nav"]');
const hamburgerLinks = document.querySelectorAll(".primary-nav a");

const isMenuOpen = () => hamburgerBtn.getAttribute("aria-expanded") === "true";

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMenuOpen()) {
    toggleAriaExpanded(hamburgerBtn);
    hamburgerBtn.focus(); // Return focus to button for keyboard users
  }
});

// Close the menu on link click
hamburgerLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (isMenuOpen()) toggleAriaExpanded(hamburgerBtn);
  });
});

// ===========================
//        Animations
// =========================

// Temporarily disable all CSS animations and transitions
// whenever the browser window is being resized
let resizeTimer;

window.addEventListener("resize", () => {
  document.body.classList.add("u-resize-animation-stopper");

  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    document.body.classList.remove("u-resize-animation-stopper");
  }, 400);
});

// Only observe elements that aren't already visible
const animatedElements = document.querySelectorAll(
  '[data-animate]:not([data-animate-state="visible"])',
);

const scrollObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.setAttribute("data-animate-state", "visible");
        observer.unobserve(entry.target); // Play only once!
      }
    });
  },
  {
    threshold: 0.15, // Triggers when 15% of the element is visible
  },
);

animatedElements.forEach((el) => {
  el.setAttribute("data-animate-state", "hidden");
  scrollObserver.observe(el);
});

// ===========================
//        Page footer
// =========================

function updateCopyrightYear() {
  const copyrightYear = document.getElementById("copyright-year");
  copyrightYear.innerText = new Date().getFullYear();
}

updateCopyrightYear();
