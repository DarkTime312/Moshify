// ===========================
//        Mobile Menu
// =========================
const hamburgerBtn = document.querySelector('[aria-controls="primary-nav"]');
const hamburgerLinks = document.querySelectorAll(".primary-nav a");

const isMenuOpen = () => hamburgerBtn.getAttribute("aria-expanded") === "true";

function toggleHamburgerMenu() {
  // If it's open, we want to close it (false). If closed, we want to open it (true).
  const willOpen = !isMenuOpen();

  // Update Accessibility attributes
  hamburgerBtn.setAttribute("aria-expanded", willOpen);
}

hamburgerBtn.addEventListener("click", toggleHamburgerMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMenuOpen()) {
    toggleHamburgerMenu();
    hamburgerBtn.focus(); // Return focus to button for keyboard users
  }
});

// Close the menu on link click
hamburgerLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (isMenuOpen()) toggleHamburgerMenu();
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
