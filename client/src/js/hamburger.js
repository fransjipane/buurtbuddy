const hamburger = document.querySelector(".hamburger");
const sidebar = document.querySelector("#side-bar");
const navMenu = document.querySelector(".hamburger-container nav");

document.querySelector("#menu").addEventListener("click", function () {
  const header = document.querySelector("header");

  if (sidebar) {
    sidebar.classList.toggle("menu-open");
  }
  header.classList.toggle("menu-open");
  if (hamburger.getAttribute("aria-expanded") === "true") {
    hamburger.setAttribute("aria-expanded", "false");
  } else {
    hamburger.setAttribute("aria-expanded", "true");
  }

  if (navMenu.classList.contains("open")) {
    navMenu.classList.remove("open");
    navMenu.classList.add("close");
  } else {
    navMenu.classList.remove("close");
    navMenu.classList.add("open");
  }
});