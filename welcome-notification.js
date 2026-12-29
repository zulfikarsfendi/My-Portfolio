
(function () {
  const pageMessages = {
    "index.html": {
      title: "Welcome to My Portfolio!",
      message: "Thank you for visiting my personal website. Feel free to explore and discover more about me."
    },

    "biodata.html": {
      title: "Welcome to My Biodata!",
      message: "Get to know more about my background and personal information."
    },

    "experience.html": {
      title: "Welcome to My Experience!",
      message: "Explore my internship journey, responsibilities, and working experiences."
    },

    "skills.html": {
      title: "Welcome to My Skills!",
      message: "Discover the skills and abilities I have developed throughout my journey."
    },

    "education.html": {
      title: "Welcome to My Education!",
      message: "Explore my academic journey and educational background."
    },

    "project.html": {
      title: "Welcome to My Projects!",
      message: "Take a look at the projects and work I have completed."
    },

    "family.html": {
      title: "Welcome to My Family!",
      message: "A little space to celebrate the people I love and cherish."
    },

    "gallery.html": {
      title: "Welcome to My Gallery!",
      message: "Enjoy exploring my favourite pictures, videos, and memories."
    },

    "contact.html": {
      title: "Welcome to My Contact Page!",
      message: "Feel free to connect with me or send a message."
    }
  };

  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  const page = pageMessages[currentPage] || pageMessages["index.html"];

  const notification = document.createElement("div");
  notification.className = "welcome-notification";
  notification.setAttribute("role", "status");
  notification.setAttribute("aria-live", "polite");

  const content = document.createElement("div");
  content.className = "welcome-notification-content";

  const heading = document.createElement("h3");
  heading.textContent = page.title;

  const paragraph = document.createElement("p");
  paragraph.textContent = page.message;

  const closeButton = document.createElement("button");
  closeButton.className = "welcome-notification-close";
  closeButton.type = "button";
  closeButton.innerHTML = "&times;";
  closeButton.setAttribute("aria-label", "Close notification");

  content.appendChild(heading);
  content.appendChild(paragraph);

  notification.appendChild(content);
  notification.appendChild(closeButton);

  document.body.appendChild(notification);

  let hideTimer;

  function hideNotification() {
    notification.classList.remove("show");
    clearTimeout(hideTimer);

    setTimeout(function () {
      notification.remove();
    }, 400);
  }

  closeButton.addEventListener("click", hideNotification);

  requestAnimationFrame(function () {
    notification.classList.add("show");
  });

  hideTimer = setTimeout(hideNotification, 5000);
})();
