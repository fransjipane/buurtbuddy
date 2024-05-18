"use strict";
(function() {
    // responsive intro button
  function addButton() {
    const textDiv = document.querySelector(".intro .text");
    const button = document.querySelector(".intro .callToAction");
    textDiv.appendChild(button);
  }
  function removeButton() {
    const button = document.querySelector(".intro .callToAction");
    const section = document.querySelector(".intro");
    if (button) {
      button.parentNode.removeChild(button);
      section.appendChild(button);
    }
  }

  function checkScreenWidth() {
    if (window.matchMedia("(min-width: 48em)").matches) {
      addButton();
    } else removeButton();
  }

  window.onload = checkScreenWidth;
  window.addEventListener("resize", checkScreenWidth);

})();


