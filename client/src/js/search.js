const searchBar = document.querySelector("#search");
const searchForm = document.querySelector(".search-bar form");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchInput = searchBar.value.replace(/\s+/g, "+");
  console.log(searchInput);

  if (window.location.pathname !== "/buddys/lijstweergave/") {
    window.location.href = `../buddys/lijstweergave/?search=${searchInput}`;
  }

  window.location.href = `
/buddys/lijstweergave/?search=${searchInput}`  
});

