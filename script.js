//Get the elements we need
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");
var themeBtn = document.getElementById("themeBtn");
var copyBtn = document.getElementById("copyBtn");
var email = document.getElementById("email");

//1. Hamburger menu (phones)
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// close the menu after clicking a link
var links = document.querySelectorAll(".nav-links a");
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

//2. Dark / light mode
var savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

themeBtn.addEventListener("click", function () {
  var current = document.documentElement.getAttribute("data-theme");

  if (current === "dark") {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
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

// 4. Highlight the nav link of the section you are viewing 
var sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {
  var current = "home";

  for (var i = 0; i < sections.length; i++) {
    var top = sections[i].offsetTop - 150;
    if (window.scrollY >= top) {
      current = sections[i].id;
    }
  }

  for (var j = 0; j < links.length; j++) {
    links[j].classList.remove("active");
    if (links[j].getAttribute("href") === "#" + current) {
      links[j].classList.add("active");
    }
  }
});
