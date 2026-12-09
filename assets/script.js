// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

// Theme toggle; preference is kept for this browser session.
const themeButtons = document.querySelectorAll(".theme-toggle");
if (sessionStorage.getItem("abc-theme") === "light") document.body.classList.add("light");
themeButtons.forEach(button => button.addEventListener("click", () => {
  document.body.classList.toggle("light");
  sessionStorage.setItem("abc-theme", document.body.classList.contains("light") ? "light" : "dark");
}));

// Portfolio category filters
const filterButtons = document.querySelectorAll(".filter");
const projectItems = document.querySelectorAll(".portfolio-item");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const selected = button.dataset.filter;
  projectItems.forEach(project => {
    project.hidden = selected !== "all" && project.dataset.category !== selected;
  });
}));

document.querySelectorAll("#year").forEach(node => node.textContent = new Date().getFullYear());
