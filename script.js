
/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuButton.textContent = isOpen ? "×" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "☰";
    });
  });
}


/* ========================================
   PROJECT TABS
======================================== */

const tabs = document.querySelectorAll(".project-tab");

const completed = document.getElementById("completed-projects");
const ongoing = document.getElementById("ongoing-projects");
const upcoming = document.getElementById("upcoming-projects");

const viewAllWrap = document.getElementById("view-all-wrap");
const viewAllButton = document.getElementById("view-all-projects");


/* ========================================
   VIEW ALL COMPLETED PROJECTS
======================================== */

if (viewAllButton && completed) {

  viewAllButton.addEventListener("click", () => {

    const isExpanded =
      viewAllButton.getAttribute("aria-expanded") === "true";

    const allProjects =
      completed.querySelectorAll(".project-card");

    allProjects.forEach((project, index) => {
      project.hidden = isExpanded ? index >= 2 : false;
    });

    viewAllButton.setAttribute(
      "aria-expanded",
      String(!isExpanded)
    );

    if (isExpanded) {
      viewAllButton.innerHTML =
        'View All Projects <span>↓</span>';
    } else {
      viewAllButton.innerHTML =
        'Show Less <span>↑</span>';
    }

  });

}


/* ========================================
   SWITCH BETWEEN COMPLETED, ONGOING
   AND UPCOMING PROJECTS
======================================== */

tabs.forEach(tab => {

  tab.addEventListener("click", () => {

    const selectedTab = tab.dataset.filter;

    // Show only the selected section
    if (completed) {
      completed.hidden = selectedTab !== "completed";
    }

    if (ongoing) {
      ongoing.hidden = selectedTab !== "ongoing";
    }

    if (upcoming) {
      upcoming.hidden = selectedTab !== "upcoming";
    }

    // View All button appears only in Completed
    if (viewAllWrap) {
      viewAllWrap.hidden = selectedTab !== "completed";
    }

    // Reset Completed projects to first two
    // whenever the Completed tab is selected
    if (selectedTab === "completed" && completed) {

      const allProjects =
        completed.querySelectorAll(".project-card");

      allProjects.forEach((project, index) => {
        project.hidden = index >= 2;
      });

      if (viewAllButton) {
        viewAllButton.setAttribute("aria-expanded", "false");
        viewAllButton.innerHTML =
          'View All Projects <span>↓</span>';
      }

    }

    // Update active tab appearance
    tabs.forEach(item => {

      const isActive = item === tab;

      item.classList.toggle("active", isActive);

      item.setAttribute(
        "aria-selected",
        String(isActive)
      );

    });

  });

});


/* ========================================
   AUTOMATIC COPYRIGHT YEAR
======================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
