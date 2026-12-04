import "./styles.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadAbout from "./about.js";

const pages = {
    home: loadHome,
    menu: loadMenu,
    about: loadAbout,
};

const navButtons = document.querySelectorAll("nav button");

function showPage(name) {
    document.querySelector("#content").textContent = "";
    pages[name]();
    window.scrollTo(0, 0);

    navButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.tab === name);
    });
}

// One listener for every [data-tab] button: nav buttons and the
// buttons created inside pages (e.g. the home page CTAs).
document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tab]");
    if (!button) return;

    // The intro animation is only for the first page load
    document.body.classList.remove("intro");
    showPage(button.dataset.tab);
});

showPage("home");
