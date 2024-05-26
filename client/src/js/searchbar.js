const searchBar = document.querySelector("#zoeken");
const searchForm = document.querySelector(".search-bar form");

searchForm.addEventListener("submit", (event) => {
  if (searchBar.value.trim().length === 0) {
    event.preventDefault();
    return;
  }
});