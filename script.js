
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
   SWITCH BETWEEN PROJECT TABS
======================================== */

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const selectedTab = tab.dataset.filter;

    if (completed) {
      completed.hidden = selectedTab !== "completed";
    }

    if (ongoing) {
      ongoing.hidden = selectedTab !== "ongoing";
    }

    if (upcoming) {
      upcoming.hidden = selectedTab !== "upcoming";
    }

    if (viewAllWrap) {
      viewAllWrap.hidden = selectedTab !== "completed";
    }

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

    tabs.forEach(item => {
      const isActive = item === tab;

      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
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


/* ========================================
   BM ASSOCIATES FAQ CHATBOT
======================================== */

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotMinimize = document.getElementById("chatbot-minimize");

const chatbotContent = document.getElementById("chatbot-content");
const chatbotMessages = document.getElementById("chatbot-messages");


/* ========================================
   CHATBOT QUESTIONS AND ANSWERS
======================================== */

const chatbotData = [

  {
    category: "Our Services",
    questions: [

      {
        question: "What services do you provide?",
        answer: "BM Associates is a complete building solutions provider. We offer building permissions, architectural and structural designing, floor planning, 2D/3D elevations, estimation, quantity surveying, consulting, supervision, turnkey construction and interior designing."
      },

      {
        question: "Do you provide architectural designing?",
        answer: "Yes! We provide architectural designing and drafting solutions for residential and commercial building requirements. Contact our team to discuss your project."
      },

      {
        question: "Do you provide structural designing?",
        answer: "Yes! Structural designing is one of the services offered by BM Associates. Get in touch with our team to discuss your building requirements."
      },

      {
        question: "Do you prepare 2D and 3D elevations?",
        answer: "Yes! We provide 2D and 3D building elevation services for residential and commercial projects."
      },

      {
        question: "Do you provide residential and commercial floor plans?",
        answer: "Yes! We provide floor planning solutions for both residential and commercial buildings, based on your requirements."
      },

      {
        question: "Do you provide estimation and quantity surveying?",
        answer: "Yes! BM Associates provides estimation and quantity surveying services to help with your building project planning."
      },

      {
        question: "Do you provide interior designing?",
        answer: "Yes! Interior designing is one of our building solutions. Contact our team to discuss your interior design requirements."
      }

    ]
  },


  {
    category: "Building & Construction",
    questions: [

      {
        question: "Do you construct residential buildings?",
        answer: "Yes! BM Associates provides residential building construction solutions. Contact our team to discuss your requirements and project details."
      },

      {
        question: "Do you construct commercial buildings?",
        answer: "Yes! We provide building solutions for commercial requirements. Get in touch with our team to discuss your proposed project."
      },

      {
        question: "Do you offer turnkey construction?",
        answer: "Yes! We offer building construction on a turnkey basis. Contact BM Associates to discuss your project requirements."
      },

      {
        question: "Do you provide construction supervision?",
        answer: "Yes! Building consulting and supervision are among our services. Contact our team for more information."
      },

      {
        question: "Can you help me plan my dream home?",
        answer: "Absolutely! BM Associates can help with your home planning requirements, including floor planning, architectural designing, structural designing, elevations, estimation and construction solutions. Let's discuss your vision!"
      },

      {
        question: "Do you provide building permissions?",
        answer: "Yes! BM Associates provides building and layout permission assistance. Contact our team to discuss your property and permission requirements."
      },

      {
        question: "Do you handle GHMC, HMDA and Gram Panchayat permissions?",
        answer: "Yes! BM Associates provides building permission assistance for GHMC, HMDA, Municipal Corporation (MC) and Gram Panchayat (GP) requirements. Contact our team to discuss your plot details and building permission requirements."
      },

      {
        question: "Can you help with building layout permissions?",
        answer: "Yes! Building and layout permission assistance is one of our services. Contact our team to discuss your layout and approval requirements."
      }

    ]
  },


  {
    category: "Our Service Locations",
    questions: [

      {
        question: "Which locations do you serve?",
        answer: "BM Associates serves Sangareddy and Hyderabad. Contact our team to discuss your project location and requirements."
      },

      {
        question: "Do you provide services in Hyderabad?",
        answer: "Yes! BM Associates provides building solutions in Hyderabad. Contact us to discuss your project requirements."
      },

      {
        question: "Do you provide services in Sangareddy?",
        answer: "Yes! Sangareddy is one of our service areas. Get in touch with our team for your building requirements."
      }

    ]
  },


  {
    category: "Contact & Enquiries",
    questions: [

      {
        question: "How can I contact BM Associates?",
        answer: "You can contact BM Associates through either of these mobile numbers: 8977130346 or 7842992621. You can also email us at Bmassociates839@gmail.com or contact us through WhatsApp."
      },

      {
        question: "Where is your office located?",
        answer: "Our office is located beside Shaheen Junior College, Water Tank Road, Manjeera Nagar, Sangareddy, Telangana, India."
      },

      {
        question: "How can I request a quotation?",
        answer: "You can request a quotation by contacting our team on WhatsApp or by calling 8977130346 or 7842992621. Please share your project requirements so our team can assist you."
      },

      {
        question: "How can I discuss my building project?",
        answer: "We would be happy to discuss your building project! Contact BM Associates through WhatsApp or call 8977130346 / 7842992621 to discuss your requirements."
      }

    ]
  }

];


/* ========================================
   CHATBOT MESSAGE HELPERS
======================================== */

function addChatMessage(message, type) {
  if (!chatbotMessages) return;

  const messageElement = document.createElement("div");

  messageElement.className =
    type === "user"
      ? "chatbot-user-message"
      : "chatbot-bot-message";

  messageElement.textContent = message;

  chatbotMessages.appendChild(messageElement);

  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}


/* ========================================
   DISPLAY CHATBOT CATEGORIES
======================================== */

function showChatbotCategories() {
  if (!chatbotContent) return;

  chatbotContent.innerHTML = `
    <p class="chatbot-section-title">
      How can we help you?
    </p>

    <div class="chatbot-category-list">
      ${chatbotData.map((item, index) => `
        <button
          class="chatbot-category"
          type="button"
          data-category="${index}">

          <span class="chatbot-category-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <span class="chatbot-category-label">
            ${item.category}
          </span>

          <span class="chatbot-chevron">›</span>

        </button>
      `).join("")}
    </div>
  `;

  chatbotContent
    .querySelectorAll(".chatbot-category")
    .forEach(button => {

      button.addEventListener("click", () => {
        const categoryIndex =
          Number(button.dataset.category);

        showChatbotQuestions(categoryIndex);
      });

    });
}


/* ========================================
   DISPLAY QUESTIONS INSIDE A CATEGORY
======================================== */

function showChatbotQuestions(categoryIndex) {
  if (!chatbotContent) return;

  const category = chatbotData[categoryIndex];

  if (!category) return;

  chatbotContent.innerHTML = `
    <button class="chatbot-back" type="button">
      ← Back to categories
    </button>

    <p class="chatbot-section-title">
      ${category.category}
    </p>

    <div class="chatbot-question-list">
      ${category.questions.map((item, index) => `
        <button
          class="chatbot-question"
          type="button"
          data-question="${index}">

          <span class="chatbot-question-label">
            ${item.question}
          </span>

          <span class="chatbot-chevron">›</span>

        </button>
      `).join("")}
    </div>
  `;

  chatbotContent
    .querySelector(".chatbot-back")
    .addEventListener("click", () => {
      showChatbotCategories();
    });

  chatbotContent
    .querySelectorAll(".chatbot-question")
    .forEach(button => {

      button.addEventListener("click", () => {
        const questionIndex =
          Number(button.dataset.question);

        showChatbotAnswer(categoryIndex, questionIndex);
      });

    });
}


/* ========================================
   DISPLAY SELECTED QUESTION AND ANSWER
======================================== */

function showChatbotAnswer(categoryIndex, questionIndex) {
  const category = chatbotData[categoryIndex];

  if (!category) return;

  const selectedQuestion =
    category.questions[questionIndex];

  if (!selectedQuestion) return;

  addChatMessage(selectedQuestion.question, "user");

  addChatMessage(selectedQuestion.answer, "bot");

  if (chatbotContent) {
    chatbotContent.innerHTML = `
      <button class="chatbot-back" type="button">
        ← Back to questions
      </button>

      <p class="chatbot-section-title">
        ${category.category}
      </p>

      <button class="chatbot-question" type="button">
        ${selectedQuestion.question}
      </button>
    `;

    chatbotContent
      .querySelector(".chatbot-back")
      .addEventListener("click", () => {
        showChatbotQuestions(categoryIndex);
      });
  }
}


/* ========================================
   OPEN AND CLOSE CHATBOT
======================================== */

function openChatbot() {
  if (!chatbotWindow || !chatbotToggle) return;

  chatbotWindow.hidden = false;
  chatbotToggle.setAttribute("aria-expanded", "true");
  chatbotToggle.setAttribute("aria-label", "Close chat");

  showChatbotCategories();
}

function closeChatbot() {
  if (!chatbotWindow || !chatbotToggle) return;

  chatbotWindow.hidden = true;
  chatbotToggle.setAttribute("aria-expanded", "false");
  chatbotToggle.setAttribute("aria-label", "Open BM Associates chat");
}

if (chatbotToggle && chatbotWindow) {

  chatbotToggle.addEventListener("click", () => {

    if (chatbotWindow.hidden) {
      openChatbot();
    } else {
      closeChatbot();
    }

  });

}

if (chatbotMinimize) {
  chatbotMinimize.addEventListener("click", closeChatbot);
}


/* ========================================
   BASIC GREETINGS
======================================== */

function handleChatbotGreeting(message) {
  const greeting = message.toLowerCase().trim();

  if (
    ["hi", "hello", "hey", "good morning",
     "good afternoon", "good evening"].includes(greeting)
  ) {
    addChatMessage(
      "Hello! Welcome to BM Associates. Please select a category to explore our building services.",
      "bot"
    );

    return true;
  }

  if (
    ["thanks", "thank you", "thank you so much"].includes(greeting)
  ) {
    addChatMessage(
      "You're welcome! Thank you for considering BM Associates. Feel free to contact our team whenever you need assistance.",
      "bot"
    );

    return true;
  }

  return false;
}


/* ========================================
   INITIALIZE CHATBOT
======================================== */

if (
  chatbotToggle &&
  chatbotWindow &&
  chatbotContent &&
  chatbotMessages
) {
  showChatbotCategories();
}
