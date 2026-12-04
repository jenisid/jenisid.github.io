/**
 * Initializes sticky navbar behavior and accessible mobile hamburger menu.
 */
export function initNavbar() {
  const header = document.querySelector("header");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  if (!header || !hamburger || !navMenu) return;

  const updateNavbarState = () => {
    if (window.scrollY > 0) {
      header.classList.add("navbar-fixed");
    } else {
      header.classList.remove("navbar-fixed");
    }
  };

  const closeMenu = () => {
    hamburger.classList.remove("hamburger-active");
    hamburger.setAttribute("aria-expanded", "false");
    navMenu.classList.add("hidden");
  };

  const toggleMenu = () => {
    const isOpen = hamburger.classList.toggle("hamburger-active");
    hamburger.setAttribute("aria-expanded", String(isOpen));
    navMenu.classList.toggle("hidden", !isOpen);
  };

  updateNavbarState();
  window.addEventListener("scroll", updateNavbarState, { passive: true });

  hamburger.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      hamburger.classList.contains("hamburger-active")
    ) {
      closeMenu();
      hamburger.focus();
    }
  });
}
