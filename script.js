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

// BM Associates Chatbot: Open and Minimize
const bmChatLauncher = document.getElementById("bmChatLauncher");
const bmChatPanel = document.getElementById("bmChatPanel");
const bmChatMinimize = document.getElementById("bmChatMinimize");

if (bmChatLauncher && bmChatPanel && bmChatMinimize) {
  bmChatLauncher.addEventListener("click", () => {
    bmChatPanel.hidden = false;
    bmChatLauncher.setAttribute("aria-expanded", "true");
  });

  bmChatMinimize.addEventListener("click", () => {
  // Close chatbot
  bmChatPanel.hidden = true;
  bmChatLauncher.setAttribute("aria-expanded", "false");

  // Clear previous category selection
  bmChatContent.dataset.currentCategory = "";

  // Reset to the main welcome categories
  bmChatContent.innerHTML = `
    <div class="bm-chat-categories">
      <button class="bm-chat-category" data-category="services">
        <span>01</span> Our Services <span>›</span>
      </button>

      <button class="bm-chat-category" data-category="construction">
        <span>02</span> Building &amp; Construction <span>›</span>
      </button>

      <button class="bm-chat-category" data-category="locations">
        <span>03</span> Our Service Locations <span>›</span>
      </button>

      <button class="bm-chat-category" data-category="contact">
        <span>04</span> Contact &amp; Enquiries <span>›</span>
      </button>
    </div>
  `;
});

}

// BM Associates Chatbot: Category and Question Navigation

const bmChatContent = document.getElementById("bmChatContent");

const bmChatQuestions = {
  services: {
    title: "Our Services",
    questions: [
      "What services do you provide?",
      "Do you provide architectural designing?",
      "Do you provide structural designing?",
      "Do you prepare 2D and 3D elevations?",
      "Do you provide residential and commercial floor plans?",
      "Do you provide estimation and quantity surveying?",
      "Do you provide interior designing?"
    ]
  },

  construction: {
    title: "Building & Construction",
    questions: [
      "Do you construct residential buildings?",
      "Do you construct commercial buildings?",
      "Do you offer turnkey construction?",
      "Do you provide construction supervision?",
      "Can you help me plan my dream home?",
      "Do you provide building permissions?",
      "Do you handle GHMC, HMDA and Gram Panchayat permissions?",
      "Can you help with building layout permissions?"
    ]
  },

  locations: {
    title: "Our Service Locations",
    questions: [
      "Which locations do you serve?",
      "Do you provide services in Hyderabad?",
      "Do you provide services in Sangareddy?"
    ]
  },

  contact: {
    title: "Contact & Enquiries",
    questions: [
      "How can I contact BM Associates?",
      "Where is your office located?",
      "How can I request a quotation?",
      "How can I discuss my building project?"
    ]
  }
};

if (bmChatContent) {
  bmChatContent.addEventListener("click", function (event) {
    const categoryButton = event.target.closest(".bm-chat-category");

    if (!categoryButton) return;

    const category = bmChatQuestions[categoryButton.dataset.category];

    if (!category) return;

    bmChatContent.innerHTML = `
      <button type="button" class="bm-chat-back">‹ Back to categories</button>
      <h4>${category.title}</h4>
      <div class="bm-chat-question-list">
        ${category.questions.map((question, index) => `
          <button type="button" class="bm-chat-question">
            ${index + 1}. ${question}
          </button>
        `).join("")}
      </div>
    `;
  });

  bmChatContent.addEventListener("click", function (event) {
    if (event.target.closest(".bm-chat-back")) {
      bmChatContent.innerHTML = `
        <div class="bm-chat-categories">
          <button class="bm-chat-category" data-category="services">
            <span>01</span> Our Services <span>›</span>
          </button>

          <button class="bm-chat-category" data-category="construction">
            <span>02</span> Building &amp; Construction <span>›</span>
          </button>

          <button class="bm-chat-category" data-category="locations">
            <span>03</span> Our Service Locations <span>›</span>
          </button>

          <button class="bm-chat-category" data-category="contact">
            <span>04</span> Contact &amp; Enquiries <span>›</span>
          </button>
        </div>
      `;
    }
  });
}

// BM Associates Chatbot: Predefined Answers

const bmChatAnswers = {
  "What services do you provide?":
    "BM Associates provides complete building solutions, including building permissions, architectural and structural designing, floor plans, 2D/3D elevations, estimation, quantity surveying, consulting, supervision, turnkey construction and interior designing.",

  "Do you provide architectural designing?":
    "Yes! We provide architectural designing and drafting services for residential and commercial buildings.",

  "Do you provide structural designing?":
    "Yes! We provide structural designing and drafting services for building projects.",

  "Do you prepare 2D and 3D elevations?":
    "Yes! We prepare 2D and 3D building elevations to help you visualize your building design.",

  "Do you provide residential and commercial floor plans?":
    "Yes! We provide floor planning services for both residential and commercial buildings.",

  "Do you provide estimation and quantity surveying?":
    "Yes! We provide building estimation and quantity surveying services.",

  "Do you provide interior designing?":
    "Yes! Interior designing is one of our services. Contact our team to discuss your requirements.",

  "Do you construct residential buildings?":
    "Yes! We undertake residential building construction projects.",

  "Do you construct commercial buildings?":
    "Yes! We provide building solutions for commercial construction projects.",

  "Do you offer turnkey construction?":
    "Yes! We offer turnkey construction solutions for building projects.",

  "Do you provide construction supervision?":
    "Yes! We provide building consulting and supervision services.",

  "Can you help me plan my dream home?":
    "Absolutely! We can help with floor planning, architectural design, structural design, elevations, estimation and construction solutions.",

  "Do you provide building permissions?":
    "Yes! We assist with building permission services. Contact our team to discuss your project requirements.",

  "Do you handle GHMC, HMDA and Gram Panchayat permissions?":
    "We provide building and layout permission services for MC, GHMC, HMDA and Gram Panchayat requirements. Contact us to discuss your location and project.",

  "Can you help with building layout permissions?":
    "Yes! Building and layout permission assistance is one of our services. Contact us with your project details.",

  "Which locations do you serve?":
    "We serve Sangareddy and Hyderabad, Telangana.",

  "Do you provide services in Hyderabad?":
    "Yes! BM Associates provides building solutions in Hyderabad. Contact us to discuss your project.",

  "Do you provide services in Sangareddy?":
    "Yes! Sangareddy is one of our service locations. Our office is also located in Sangareddy.",

  "How can I contact BM Associates?":
    "You can call us at 8977130346 or 7842992621, or email Bmassociates839@gmail.com.",

  "Where is your office located?":
    "Our office is beside Shaheen Junior College, Water Tank Road, Manjeera Nagar, Sangareddy, Telangana.",

  "How can I request a quotation?":
    "Please contact us on 8977130346 or 7842992621 to discuss your project requirements and quotation.",

  "How can I discuss my building project?":
    "We would be happy to discuss your project. Contact us by phone or WhatsApp at 8977130346."
};

if (bmChatContent) {
  bmChatContent.addEventListener("click", function (event) {
    const questionButton = event.target.closest(".bm-chat-question");

    if (questionButton) {
      const question = questionButton.textContent.trim()
        .replace(/^\d+\.\s*/, "");

      const answer = bmChatAnswers[question];

      if (!answer) return;

      const categoryTitle = bmChatContent.querySelector("h4")?.textContent;

      bmChatContent.innerHTML = `
        <button type="button" class="bm-chat-back-questions">
          ‹ Back to questions
        </button>
        <div class="bm-chat-answer">
          <strong>${question}</strong>
          <p>${answer}</p>
        </div>
      `;

      bmChatContent.dataset.currentCategory = categoryTitle;
      return;
    }

    if (event.target.closest(".bm-chat-back-questions")) {
      const category = Object.values(bmChatQuestions).find(
        item => item.title === bmChatContent.dataset.currentCategory
      );

      if (!category) return;

      bmChatContent.innerHTML = `
        <button type="button" class="bm-chat-back">‹ Back to categories</button>
        <h4>${category.title}</h4>
        <div class="bm-chat-question-list">
          ${category.questions.map((question, index) => `
            <button type="button" class="bm-chat-question">
              ${index + 1}. ${question}
            </button>
          `).join("")}
        </div>
      `;
    }
  });
}