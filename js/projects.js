const base = import.meta.env.BASE_URL;

const projects = [
    {
        title: "A Family of Slush",
        thumbnail: `${base}assets/project1.png`,
        description: "In this project, my group and I designed a quirky slushy machine to fit the \"family of buttons\" theme. When mixing combinations of slushy flavours, the receipt prints differently based on the ratios of slush added.",
        details: "My button was titled \"Funky Fig\", where I animated a wobbly idle animation, and an explosion when my button was clicked. All of our buttons' fruits were picked based on a personality test, where we then added our own spin to each of them.  I contributed by helping design the layout of the slushy machine itself, alongside how a \"reset\" button would work (the trashcan icon)." +
            "<br><br> Our overall design decisions were based on emulating a playful and messy UI, contrasting clean and professionally made websites in an attempt to emphasize our personalities.",
        visual: `${base}assets/figGif.gif`,
        link: "https://zakisalam223.github.io/CPSC581Group6Project1/"
    },
    {
        title: "WeeModel",
        thumbnail: `${base}assets/weeModelGif.gif`,
        description: "For this project, my group and I decided to develop a live, gamified puzzle that would help beginners learn CAD systems from experts. The idea is for the \"Game Master\" to design and choose a level for the Novice to play.",
        details: "My main contribution to this project was designing the 3D puzzle scene. This sketch was meant to illustrate the Game Master's puzzle editor screen, which ended up carrying over to the puzzle's scene itself. <br><br>" +
            "This gamified puzzle idea stemmed from some of the design choices of the Nintendo Wii, which ultimately inspired my portfolio's design as well!",
        visual: `${base}assets/weeModelSketch.jpg`,
        link: "https://zakisalam223.github.io/CPSC581Group6Project2/"
    },
    {
        title: "Augmented Korean BBQ",
        thumbnail: `${base}assets/project3.jpg`,
        description: "My group and I created a multi-timer system to be used while at a Korean BBQ, making use of intuitive LED colors and blinking speeds for the timer indications on two sides of the grill.",
        details: "I mainly worked on programming the selection logic for picking a grill with the joystick, alongside helping build the table to hide the wiring. While we went through many iterations of designs for this project, we decided on this two-sided grill approach.<br><br>" +
            "What I've learned from this project is the importance of abstracting away unnecessary details for the user to let them experience the results themselves, rather than letting them understand exactly how it was implemented.",
        visual: `${base}assets/diagramKBBQ.png`,
        link: "https://www.youtube.com/watch?v=VABHzoFOO8U"
    },
    {
        title: "Alien Surfing Game",
        thumbnail: `${base}assets/alienSurfing.png`,
        description: "In this solo project, I developed an endless surfing game, featuring an alien character. The player does tricks for points, gets powerups, and avoids obstacles.",
        details: "I created this in Unity 6. Some of the design techniques I used in this game have carried over to my other projects, such as using strong color and texture contrasts to highlight important features. One technique that I have used prominently both in this game and in this portfolio is the use of shaders to create this contrast.",
        visual: `${base}assets/alienSurfGif.gif`
    }
];


function createProjectContainer({ title, thumbnail, description, details, visual = null, link = null }) {
    const container = document.createElement("div");
    container.className = "project-container";

    const image = `<img src="${thumbnail}" alt="${title}">`;

    const thumbnailHTML = link
        ? `<a class="thumbnail-link" href="${link}" target="_blank" rel="noopener noreferrer">${image}</a>`
        : image;

    container.innerHTML = `
        <div class="project-viewport">
            <div class="project-slide slide-front">
                ${thumbnailHTML}
                <div class="project-info">
                    <h2>${title}</h2>
                    <p>${description}</p>
                </div>
            </div>

            <div class="project-slide slide-back">
                <div class="project-info">
                    <p>${details}</p>
                </div>
                ${visual ? `<img src="${visual}" alt="${title}">` : ""}
            </div>
        </div>

        <button class="project-button" aria-label="Toggle details" aria-expanded="false">
            <i class="fa-solid fa-caret-down"></i>
        </button>
    `;

    const button = container.querySelector(".project-button");

    button.addEventListener("click", () => {

        // removes the project-container's flip class if it's there,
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