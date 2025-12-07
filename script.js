//search box overlay
const searchToggle = document.getElementById("searchToggle");
const searchBar = document.getElementById("searchBar");

searchToggle.addEventListener("click", function () {
    searchBar.classList.toggle("active");
    searchBar.focus();
});

