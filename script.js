const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});
document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
const tabs = document.querySelectorAll(".project-tab");
const completed = document.getElementById("completed-projects");
const ongoing = document.getElementById("ongoing-projects");
tabs.forEach(tab => tab.addEventListener("click", () => {
  const showCompleted = tab.dataset.filter === "completed";
  completed.hidden = !showCompleted;
  ongoing.hidden = showCompleted;
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
}));
document.getElementById("year").textContent = new Date().getFullYear();
