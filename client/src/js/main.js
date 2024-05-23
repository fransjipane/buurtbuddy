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
    const introContainer = document.querySelector(".intro .container");
    if (button) {
      button.parentNode.removeChild(button);
      introContainer.appendChild(button);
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


