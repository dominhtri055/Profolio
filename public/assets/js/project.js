const projects = [
  {
    title: "Personal Information Bot",
    description:
      "A chatbot-style application that helps users organize and present personal information in a simple, structured interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "",
    github: "https://github.com/yourusername/project-1",
    demo: "#"
  },
  {
    title: "Restaurant Management App",
    description:
      "A web-based system for managing restaurant events, menus, and reservations with a clean and practical interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "",
    github: "https://github.com/yourusername/project-2",
    demo: "#"
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive portfolio website designed to showcase projects, technical skills, and contact information professionally.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "",
    github: "https://github.com/yourusername/project-3",
    demo: "#"
  },
  {
    title: "Notes App",
    description:
      "A simple application for creating and organizing notes with a focus on usability, structure, and clean UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "",
    github: "https://github.com/yourusername/project-4",
    demo: "#"
  }
];

function createProjectCard(project) {
  const techTags = project.tech.map((item) => `<span>${item}</span>`).join("");

  const imageBlock = project.image
    ? `
      <div class="project-image-wrap">
        <img src="${project.image}" alt="${project.title}">
      </div>
    `
    : `
      <div class="project-image-wrap">
        <div class="project-placeholder">${project.title}</div>
      </div>
    `;

  return `
    <div class="project-card">
      ${imageBlock}
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>

        <div class="project-tech">
          ${techTags}
        </div>

        <div class="project-links">
          <a href="${project.github}" target="_blank">GitHub</a>
          <a href="${project.demo}" target="_blank">Live Demo</a>
        </div>
      </div>
    </div>
  `;
}

function renderFeaturedProjects() {
  const featuredProjects = document.getElementById("featuredProjects");
  if (!featuredProjects) return;

  featuredProjects.innerHTML = projects
    .slice(0, 3)
    .map(createProjectCard)
    .join("");
}

function renderAllProjects() {
  const projectList = document.getElementById("projectList");
  if (!projectList) return;

  projectList.innerHTML = projects
    .map(createProjectCard)
    .join("");
}