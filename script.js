//Get the elements we need
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");
var themeBtn = document.getElementById("themeBtn");
var themeIcon = document.getElementById("themeIcon");
var copyBtn = document.getElementById("copyBtn");
var email = document.getElementById("email");
var certificateModal = document.getElementById("certificateModal");
var modalClose = document.getElementById("modalClose");
var modalTitle = document.getElementById("modalTitle");
var modalImage = document.getElementById("modalImage");
var modalText = document.getElementById("modalText");
var modalTech = document.getElementById("modalTech");
var modalLink = document.getElementById("modalLink");
var backToTop = document.querySelector(".back-to-top");
var lastModalButton;

// Show details in the modal for projects, certificates, and social links.
var modalButtons = document.querySelectorAll(".view-btn[data-title]");
for (var modalButtonIndex = 0; modalButtonIndex < modalButtons.length; modalButtonIndex++) {
  modalButtons[modalButtonIndex].addEventListener("click", function (event) {
    event.preventDefault();
    lastModalButton = this;
    modalTitle.textContent = this.getAttribute("data-title");
    var image = this.getAttribute("data-image");
    if (image) {
      modalImage.src = image;
      modalImage.alt = this.getAttribute("data-title") + " image";
      modalImage.hidden = false;
    } else {
      modalImage.removeAttribute("src");
      modalImage.alt = "";
      modalImage.hidden = true;
    }
    modalText.textContent = this.getAttribute("data-text");
    modalTech.textContent = "";
    var tech = this.getAttribute("data-tech");
    if (tech) {
      var techItems = tech.split(",");
      for (var techIndex = 0; techIndex < techItems.length; techIndex++) {
        var tag = document.createElement("span");
        tag.className = "project-tag";
        tag.textContent = techItems[techIndex].trim();
        modalTech.appendChild(tag);
      }
      modalTech.hidden = false;
    } else {
      modalTech.hidden = true;
    }
    modalLink.href = this.getAttribute("data-link");
    var linkLabel = this.getAttribute("data-link-label") || "Open link";
    modalLink.textContent = linkLabel;
    if (linkLabel === "Verify on Sololearn") {
      modalLink.target = "_blank";
      modalLink.rel = "noopener";
    } else {
      modalLink.removeAttribute("target");
      modalLink.removeAttribute("rel");
    }
    certificateModal.hidden = false;
    certificateModal.setAttribute("aria-hidden", "false");
    modalClose.focus();
  });
}

function closeCertificateModal() {
  certificateModal.hidden = true;
  certificateModal.setAttribute("aria-hidden", "true");
  if (lastModalButton) {
    lastModalButton.focus();
  }
}

modalClose.addEventListener("click", closeCertificateModal);
certificateModal.addEventListener("click", function (event) {
  if (event.target === certificateModal) {
    closeCertificateModal();
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !certificateModal.hidden) {
    closeCertificateModal();
  }
});

//1. Hamburger menu (phones)
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// close the menu after clicking a link
var links = document.querySelectorAll(".nav-links a");
var pendingSection = "";
var activeLinkTimer;

function setActiveLink(sectionId) {
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove("active");
    if (links[i].getAttribute("href") === "#" + sectionId) {
      links[i].classList.add("active");
    }
  }
}

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    pendingSection = this.getAttribute("href").slice(1);
    setActiveLink(pendingSection);
    navLinks.classList.remove("open");

    clearTimeout(activeLinkTimer);
    activeLinkTimer = setTimeout(function () {
      pendingSection = "";
      updateActiveLink();
    }, 1200);
  });
}

//2. Dark / light mode
var savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

function updateThemeIcon() {
  var isDark = document.documentElement.getAttribute("data-theme") === "dark";
  themeIcon.innerHTML = isDark
    ? '<svg viewBox="0 0 24 24" role="img" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>'
    : '<svg viewBox="0 0 24 24" role="img" aria-hidden="true"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6a8.5 8.5 0 1 0 11.6 11.6Z"/></svg>';
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}

updateThemeIcon();

themeBtn.addEventListener("click", function () {
  var current = document.documentElement.getAttribute("data-theme");

  if (current === "dark") {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }

  updateThemeIcon();
});

//3. Copy email button
copyBtn.addEventListener("click", function () {
  navigator.clipboard.writeText(email.textContent);
  copyBtn.textContent = "Copied!";

  // change the text back after 2 seconds
  setTimeout(function () {
    copyBtn.textContent = "Copy email";
  }, 2000);
});

// 4. Highlight the current section
var sections = document.querySelectorAll("section");

function updateActiveLink() {
  var current = "home";

  for (var i = 0; i < sections.length; i++) {
    var top = sections[i].offsetTop - 150;
    if (window.scrollY >= top) {
      current = sections[i].id;
    }
  }

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = "contact";
  }

  setActiveLink(current);
}

function updateBackToTop() {
  backToTop.classList.toggle("is-visible", window.scrollY > 300);
}

window.addEventListener("scroll", function () {
  updateBackToTop();
  if (pendingSection) {
    clearTimeout(activeLinkTimer);
    activeLinkTimer = setTimeout(function () {
      pendingSection = "";
      updateActiveLink();
    }, 200);
  } else {
    updateActiveLink();
  }
});
window.addEventListener("hashchange", function () {
  setActiveLink(window.location.hash.slice(1));
});
window.addEventListener("load", updateActiveLink);
window.addEventListener("load", updateBackToTop);
updateActiveLink();
updateBackToTop();
