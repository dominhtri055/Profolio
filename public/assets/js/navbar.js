function getBasePath() {
  const isInPagesFolder = window.location.pathname.includes("/pages/");
  return isInPagesFolder ? "../" : "";
}

function renderNavbar() {
  const navbarTarget = document.getElementById("navbar");
  if (!navbarTarget) return;

  const base = getBasePath();

  navbarTarget.innerHTML = `
    <header class="header">
      <div class="container navbar">
        <a href="${base}index.html" class="logo">Tri.</a>

        <button class="menu-toggle" id="menuToggle" aria-label="Toggle navigation">
          ☰
        </button>

        <nav class="nav" id="navMenu">
          <a href="${base}index.html" class="nav-link" data-page="home">Home</a>
          <a href="${base}pages/about.html" class="nav-link" data-page="about">About</a>
          <a href="${base}pages/projects.html" class="nav-link" data-page="projects">Projects</a>
          <a href="${base}pages/contact.html" class="nav-link" data-page="contact">Contact</a>
          <a href="${base}resume/resume.pdf" class="resume-btn" target="_blank">Resume</a>
        </nav>
      </div>
    </header>
  `;
}

function renderFooter() {
  const footerTarget = document.getElementById("footer");
  if (!footerTarget) return;

  footerTarget.innerHTML = `
    <footer class="footer">
      <div class="container footer-content">
        <p>© <span id="year"></span> Tri. All rights reserved.</p>
      </div>
    </footer>
  `;
}

renderNavbar();
renderFooter();