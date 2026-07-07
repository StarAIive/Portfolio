const scenePlanets = document.querySelectorAll(".planet");
const main = document.querySelector("main");
const planetScene = document.getElementById("planetScene");
const scenePlanet = document.getElementById("scenePlanet");
const projectPlanet = document.getElementById("projectPlanet");
const miniStar = document.getElementById("miniStar");
const holoScreen = document.getElementById("holoScreen");
const holoTitle = document.querySelector(".holo-panel h2");
const holoText = document.querySelector(".holo-panel p");
const holoPanel = document.querySelector(".holo-panel");
const nextButton = document.getElementById("nextProject");
const prevButton = document.getElementById("prevProject");
const profileStar = document.getElementById("profileImage");
const profileScreen = document.getElementById("profileScreen");
const profileBackButton = document.getElementById("profileBackButton");
const miniStarLabel = document.getElementById("miniStarLabel");

let currentSection = null;
let currentItems = [];
let currentItemIndex = 0;
let portfolioData = null;

function displayItem(item) {
    holoTitle.textContent = item.title;
    if (item.type === "skills-grid") {
        holoText.innerHTML = `
            <div class="skills-grid">
                ${item.skills.map(skill => `
                    <div class="skill-card">
                        <span class="skill-dot"></span>
                        <span>${skill}</span>
                    </div>
                `).join("")}
            </div>
        `;
        return;
    }
    if (item.type === "contact-form") {
    holoText.innerHTML = `
        <form class="contact-form" id="contact-form">

            <input
                type="hidden"
                name="access_key"
                value="62851273-0e73-43de-8177-75a7f6e504f7"
            >

            <label>
                Email
                <input
                    type="email"
                    name="email"
                    placeholder="Votre adresse email"
                    required
                >
            </label>

            <label>
                Sujet
                <input
                    type="text"
                    name="subject"
                    placeholder="Objet du message"
                    required
                >
            </label>

            <label>
                Message
                <textarea
                    name="message"
                    placeholder="Écrivez votre message..."
                    required
                ></textarea>
            </label>

            <button type="submit">
                TRANSMETTRE
            </button>

            <p id="contact-status"></p>

        </form>
    `;

    initContactForm();

    return;
}

    holoText.innerHTML = `
        <strong>${item.date}</strong><br>
        ${item.subtitle}<br><br>
        ${item.description}
    `;
}

function showBootMessage(project) {
    holoPanel.classList.add("centered");
    holoTitle.classList.remove("glitch-text");

    holoTitle.textContent = "SIGNAL DÉTECTÉ";
    holoText.innerHTML = "";

    setTimeout(() => {
        holoTitle.classList.add("glitch-text");

        setTimeout(() => {
            holoTitle.classList.remove("glitch-text");
            holoPanel.classList.remove("centered");

            displayItem(project);

            holoTitle.classList.remove("fade-in-text");
            holoText.classList.remove("fade-in-text");

            void holoTitle.offsetWidth;
            void holoText.offsetWidth;

            holoTitle.classList.add("fade-in-text");
            holoText.classList.add("fade-in-text");
        }, 350);
    }, 1500);
}

function slideToItem(direction) {
    if (!currentItems || currentItems.length === 0) return;

    const outClass = direction === "next" ? "slide-out-left" : "slide-out-right";
    const inClass = direction === "next" ? "slide-in-right" : "slide-in-left";

    currentItemIndex += direction === "next" ? 1 : -1;

        if (currentItemIndex >= currentItems.length) {
            currentItemIndex = 0;
        }

        if (currentItemIndex < 0) {
            currentItemIndex = currentItems.length - 1;
        }

    holoPanel.classList.remove(
        "slide-in-right",
        "slide-in-left",
        "slide-out-left",
        "slide-out-right"
    );

    holoPanel.classList.add(outClass);

    setTimeout(() => {
        displayItem(currentItems[currentItemIndex]);

        holoPanel.classList.remove(outClass);

        void holoPanel.offsetWidth;

        holoPanel.classList.add(inClass);
    }, 500);
}

scenePlanets.forEach((planet) => {
    planet.addEventListener("click", () => {
        document.querySelector(".star-current-label")?.classList.add("hidden");

        const isProjectPlanet = planet.dataset.sceneType === "projects";

        holoScreen.classList.remove("closing");

        if (isProjectPlanet) {
            scenePlanet.classList.add("hidden");
            projectPlanet.classList.add("active");
        } else {
            scenePlanet.classList.remove("hidden");
            projectPlanet.classList.remove("active");
            scenePlanet.src = planet.dataset.scenePlanet;
        }

        main.style.transform = "translateY(-100vh)";
        planetScene.style.opacity = "1";
        planetScene.classList.add("visible");

        setTimeout(() => {
            if (isProjectPlanet) {
                projectPlanet.style.transform = "translateY(0)";
            } else {
                scenePlanet.style.transform = "translateY(0)";
            }
        }, 200);

        setTimeout(() => {
            miniStar.classList.add("visible");
            miniStarLabel.classList.add("visible");
        }, 1500);

        setTimeout(() => {
            holoScreen.classList.remove("profile-mode");
            holoScreen.classList.add("visible");

            fetch("assets/data/portfolio-content.json")
                .then(response => response.json())
                .then(data => {
                    portfolioData = data;

                        currentSection = planet.dataset.sceneType;

                        if (!currentSection) {
                            console.warn("Aucune section JSON définie pour cette planète :", planet);
                            return;
                        }

                        currentItems = portfolioData[currentSection] || [];
                        currentItemIndex = 0;

                        if (currentItems.length === 0) return;

                        showBootMessage(currentItems[currentItemIndex]);
                });
        }, 900);
    });
});

nextButton.addEventListener("click", () => {
    slideToItem("next");
});

prevButton.addEventListener("click", () => {
    slideToItem("prev");
});

miniStar.addEventListener("click", () => {
    if (window.astroTooltip) {
        window.astroTooltip.classList.remove("visible");
    }

    const milkyWay = document.querySelector(".transition-space-bg");

    if (milkyWay) {
        milkyWay.style.opacity = "0";
    }

    holoScreen.classList.add("closing");

    setTimeout(() => {
        holoScreen.classList.remove("visible");
        holoScreen.classList.remove("closing");

        holoPanel.classList.remove(
            "slide-in-right",
            "slide-in-left",
            "slide-out-left",
            "slide-out-right",
            "centered"
        );

        holoText.innerHTML = "";
        holoTitle.textContent = "";
    }, 900);

    miniStar.classList.remove("visible");
    miniStarLabel.classList.remove("visible");

    setTimeout(() => {
        scenePlanet.style.transform = "translateY(100%)";
        projectPlanet.style.transform = "translateY(100%)";
        main.style.transform = "translateY(0)";
    }, 700);

    setTimeout(() => {
        planetScene.style.opacity = "0";
        planetScene.classList.remove("visible");
        document.querySelector(".star-current-label")?.classList.remove("hidden");

        projectPlanet.classList.remove("active");
        scenePlanet.classList.remove("hidden");

        if (milkyWay) {
            milkyWay.style.opacity = "1";
        }
    }, 2200);
});

if (profileStar) {
    profileStar.addEventListener("click", () => {
        if (window.astroTooltip) {
            window.astroTooltip.classList.remove("visible");
        }

        document.querySelector(".star-current-label")?.classList.add("hidden");

        planets.forEach((planet) => {
            planet.classList.add("profile-hidden");
        });

        fetch("assets/data/portfolio-content.json")
            .then(response => response.json())
            .then(data => {
                holoTitle.textContent = data.profile.title;
                holoText.innerHTML = data.profile.description;
                
                const ageElement = document.getElementById("age");

                if (ageElement) {
                    const birthDate = new Date(2005, 7, 27);
                    const today = new Date();

                    let age = today.getFullYear() - birthDate.getFullYear();

                    if (
                        today.getMonth() < birthDate.getMonth() ||
                        (today.getMonth() === birthDate.getMonth() &&
                        today.getDate() < birthDate.getDate())
                    ) {
                        age--;
                    }

                    ageElement.textContent = age;
                }
                            });

        setTimeout(() => {
            profileStar.classList.add("profile-zoom");
        }, 500);

        setTimeout(() => {
            holoScreen.classList.add("profile-mode");
            holoScreen.classList.add("visible");
        }, 1400);
    });
}

if (profileBackButton) {
    profileBackButton.addEventListener("click", () => {
        holoScreen.classList.add("closing");

        setTimeout(() => {
            holoScreen.classList.remove("visible");
            holoScreen.classList.remove("closing");
            holoScreen.classList.remove("profile-mode");

            holoPanel.classList.remove("centered");
            holoText.innerHTML = "";
            holoTitle.textContent = "";
        }, 900);

        setTimeout(() => {
            profileStar.classList.remove("profile-zoom");
            document.querySelector(".star-current-label")?.classList.remove("hidden");
            profileStar.setAttribute(
                    "data-label",
                    "Cliquer pour voir le profil"
                );
        }, 700);

        setTimeout(() => {
            planets.forEach((planet) => {
                planet.classList.remove("profile-hidden");

                planet.classList.remove("profile-ghost-in");
                void planet.offsetWidth;
                planet.classList.add("profile-ghost-in");

                setTimeout(() => {
                    planet.classList.remove("profile-ghost-in");
                }, 900);
                
            });
        }, 1600);
    });
}