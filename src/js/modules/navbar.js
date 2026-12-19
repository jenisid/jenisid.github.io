export function initNavbar() {
  const header = document.querySelector("header");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  if (!header || !hamburger || !navMenu) return;

  const updateNavbarState = () => {
    header.classList.toggle("navbar-fixed", window.scrollY > 0);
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
