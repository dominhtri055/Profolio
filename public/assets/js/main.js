document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const path = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav-link");
  let currentPage = "home";

  if (path.includes("about.html")) {
    currentPage = "about";
  } else if (path.includes("projects.html")) {
    currentPage = "projects";
  } else if (path.includes("contact.html")) {
    currentPage = "contact";
  }

  navLinks.forEach((link) => {
    if (link.dataset.page === currentPage) {
      link.classList.add("active");
    }
  });

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("show");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("show");
      });
    });
  }

  if (typeof renderFeaturedProjects === "function") {
    renderFeaturedProjects();
  }

  if (typeof renderAllProjects === "function") {
    renderAllProjects();
  }
});