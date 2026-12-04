
import { initializeScene } from "./scene.js";
import { addProjects } from "./projects.js";


addProjects();

// navigation stuff
const buttons = document.querySelectorAll(".main-button");
const pages = document.querySelectorAll(".page");

buttons.forEach(button => {
    button.addEventListener("click", updatePage);
});

const shaderScene = await initializeScene();

function updatePage(event) {

    const clickedButton = event.currentTarget;
    const targetPage = clickedButton.dataset.page;

    // deactivating all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // deactivating all buttons
    buttons.forEach(button => {
        button.classList.remove("selected");
    });

    // activating selected page
    const selectedPage = document.getElementById(targetPage);

    if (selectedPage) {
        selectedPage.classList.add("active");
        clickedButton.classList.add("selected");
    }


}