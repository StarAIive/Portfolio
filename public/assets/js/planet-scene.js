const scenePlanets = document.querySelectorAll("[data-scene-planet]");
const main = document.querySelector("main");
const planetScene = document.getElementById("planetScene");
const scenePlanet = document.getElementById("scenePlanet");
const miniStar = document.getElementById("miniStar");

scenePlanets.forEach((planet) => {
    planet.addEventListener("click", () => {
        scenePlanet.src = planet.dataset.scenePlanet;

        main.style.transform = "translateY(-100vh)";
        planetScene.style.opacity = "1";

        setTimeout(() => {
            scenePlanet.style.transform = "translateY(0)";
        }, 200);

        setTimeout(() => {
            miniStar.classList.add("visible");
        }, 1500);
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

    miniStar.classList.remove("visible");

    setTimeout(() => {
        scenePlanet.style.transform = "translateY(100%)";
        main.style.transform = "translateY(0)";
    }, 700);

    setTimeout(() => {
        planetScene.style.opacity = "0";

        if (milkyWay) {
            milkyWay.style.opacity = "1";
        }
    }, 2200);
});
