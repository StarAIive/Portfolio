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

function showBootMessage() {
    holoPanel.classList.add("centered");
    holoTitle.classList.remove("glitch-text");

    holoTitle.textContent = "SIGNAL DÉTECTÉ";
    holoText.innerHTML = "";

    setTimeout(() => {
        holoTitle.classList.add("glitch-text");

        setTimeout(() => {
            holoTitle.classList.remove("glitch-text");
            holoPanel.classList.remove("centered");

            holoTitle.textContent = "MESSAGE FROM EARTH";
            holoText.innerHTML = "Ceci est une phrase de test.";

            holoTitle.classList.remove("fade-in-text");
            holoText.classList.remove("fade-in-text");

            // Force le navigateur à réinitialiser l'animation
            void holoTitle.offsetWidth;
            void holoText.offsetWidth;

            holoTitle.classList.add("fade-in-text");
            holoText.classList.add("fade-in-text");
        }, 350);
    }, 1500);
}

scenePlanets.forEach((planet) => {
    planet.addEventListener("click", () => {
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

        setTimeout(() => {
            if (isProjectPlanet) {
                projectPlanet.style.transform = "translateY(0)";
            } else {
                scenePlanet.style.transform = "translateY(0)";
            }
        }, 200);

        setTimeout(() => {
            miniStar.classList.add("visible");
        }, 1500);

        setTimeout(() => {
            holoScreen.classList.add("visible");
            showBootMessage();
        }, 900);
    });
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
    }, 900);

    miniStar.classList.remove("visible");

    setTimeout(() => {
        scenePlanet.style.transform = "translateY(100%)";
        projectPlanet.style.transform = "translateY(100%)";
        main.style.transform = "translateY(0)";
    }, 700);

    setTimeout(() => {
        planetScene.style.opacity = "0";
        projectPlanet.classList.remove("active");
        scenePlanet.classList.remove("hidden");

        if (milkyWay) {
            milkyWay.style.opacity = "1";
        }
    }, 2200);
});