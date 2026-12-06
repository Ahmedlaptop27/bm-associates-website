
// MOBILE NAVIGATION
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  })
);


// PROJECT TABS
const tabs = document.querySelectorAll(".project-tab");
const completed = document.getElementById("completed-projects");
const ongoing = document.getElementById("ongoing-projects");

const viewAllWrap = document.getElementById("view-all-wrap");
const viewAllButton = document.getElementById("view-all-projects");


// VIEW ALL COMPLETED PROJECTS
if (viewAllButton && completed) {
  const extraProjects = completed.querySelectorAll(".project-card[hidden]");

  viewAllButton.addEventListener("click", () => {
    const isExpanded = viewAllButton.getAttribute("aria-expanded") === "true";

    extraProjects.forEach(project => {
      project.hidden = isExpanded;
    });

    viewAllButton.setAttribute("aria-expanded", String(!isExpanded));
    viewAllButton.textContent = isExpanded
      ? "View All Projects"
      : "Show Less";
  });
}


// SWITCH BETWEEN COMPLETED AND ONGOING
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const showCompleted = tab.dataset.filter === "completed";

    completed.hidden = !showCompleted;
    ongoing.hidden = showCompleted;

    if (viewAllWrap) {
      viewAllWrap.hidden = !showCompleted;
    }

    // Reset completed projects to show only two initially
    if (viewAllButton && showCompleted) {
      const extraProjects = completed.querySelectorAll(".project-card");
      extraProjects.forEach((project, index) => {
        project.hidden = index >= 2;
      });

      viewAllButton.setAttribute("aria-expanded", "false");
      viewAllButton.textContent = "View All Projects";
    }

    tabs.forEach(item => {
      const active = item === tab;

      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
  });
});


// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent = new Date().getFullYear();
