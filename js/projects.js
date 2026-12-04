const projects = [
    {
        title: "A Family of Slush",
        image: "./assets/project1.png",
        description: "Blah blah",
        details: "hi"
    },
    {
        title: "WeeModel",
        image: "./assets/project2.png",
        description: "Blah blah",
        details: "hi"
    },
    {
        title: "Augmented Korean BBQ",
        image: "./assets/project3.jpg",
        description: "Blah blah",
        details: "hi"
    },
    {
        title: "Alien Surfing Game",
        image: "./assets/alienSurfing.png",
        description: "Blah blah",
        details: "sjdhfjsdhjsfhsjdhfsjdfhsjdhfjsdhfjsdhfs fsjdhfjshdfjshdfh",
        gif: "./assets/alienSurfGif.gif"
    }
];


function createProjectContainer({ title, image, description, details, gif = null}) {
    const container = document.createElement("div");
    container.className = "project-container";

    container.innerHTML = `
        <div class="project-viewport">
            <div class="project-slide slide-front">
                <img src="${image}" alt="${title}">
                <div class="project-info">
                    <h2>${title}</h2>
                    <p>${description}</p>
                </div>
            </div>

            <div class="project-slide slide-back">
                <div class="project-info">
                    <p>${details}</p>
                </div>
                ${gif ? `<img src="${gif}" alt="${title} demo">` : ""}
            </div>
        </div>

        <button class="project-button" aria-label="Toggle details" aria-expanded="false">
            <i class="fa-solid fa-caret-down"></i>
        </button>
    `;

    const button = container.querySelector(".project-button");

    button.addEventListener("click", () => {

        // removes the project-contain's flip class if it's there,
        // otherwise adds it.
        // Since the front starts as visible and the back is hidden,
        // clicking swaps the 2 states so each click swaps between the front and back.
        // The css rules are either active or deactivated, depending on the flip state
        const isFlipped = container.classList.toggle("flipped");

        // setting button's expanded attribute to true if its flipped and vice versa
        button.setAttribute("aria-expanded", isFlipped);
    });

    return container;
}

export function addProjects() {
    const list = document.querySelector(".project-list");
    projects.forEach(project => list.appendChild(createProjectContainer(project)));
}