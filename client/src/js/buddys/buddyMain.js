import { loadBuddys } from "../view/buddyList";

const form = document.querySelector("#filterForm");
const modal = document.querySelector(".filter-sort-modal");
const openButton = document.querySelector("#filterSort");
const submitButton = document.querySelector(
  "#filterForm button[type='submit']"
);
const clearButton = document.querySelector("#clearForm");

const toggleFilter = function () {
  modal.classList.toggle("expanded");
  if (submitButton.getAttribute("aria-expanded") === "true") {
    submitButton.setAttribute("aria-expanded", "false");
  } else {
    submitButton.setAttribute("aria-expanded", "true");
  }
};

openButton.addEventListener("click", () => {
  toggleFilter();
});

const urlParams = new URLSearchParams(window.location.search);
let searchQuery = urlParams.get("search");

if (searchQuery) {
  searchQuery = searchQuery.replace(/\s+/g, "%2b");
  loadBuddys(searchQuery).catch((err) => console.error(err));
}

if (!searchQuery) {
  loadBuddys();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const filterOptions = [];
  const checkboxes = document.querySelectorAll(
    'input[type="checkbox"]:checked'
  );
  checkboxes.forEach((checkbox) => {
    filterOptions.push(checkbox.value);
  });

  const sortSelect = document.querySelector("#sortName");
  const sortOption = sortSelect.value

  if (searchQuery) loadBuddys(searchQuery, filterOptions, sortOption);
  else loadBuddys(undefined, filterOptions.join(","), sortOption);


  toggleFilter();
});

clearButton.addEventListener("click", () => {
  form.reset();
});
