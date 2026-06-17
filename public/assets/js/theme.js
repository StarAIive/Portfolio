const html = document.documentElement;
const button = document.getElementById("themeToggle");
const profileImage = document.getElementById("profileImage");

button.addEventListener("click", () => {
    const isDark = html.dataset.theme === "dark";

    html.dataset.theme = isDark ? "light" : "dark";

    const newProfileSrc = isDark
    ? "/assets/images/profile-light.png"
    : "/assets/images/profile-dark.png";

    profileImage.src = newProfileSrc;

    const miniStar = document.getElementById("miniStar");
    if (miniStar) {
        miniStar.src = newProfileSrc;
    }

    button.textContent = "";
});

const video = document.getElementById("background-video");
const videoToggle = document.getElementById("videoToggle");

videoToggle.addEventListener("click", () => {
    video.classList.toggle("video-hidden");

    const milkyWay = document.querySelector(".transition-space-bg");

    if (milkyWay) {
        milkyWay.classList.toggle("video-hidden");
    }

    videoToggle.textContent = "";
});

const planets = document.querySelectorAll(".planet");
const solarSystem = document.querySelector(".solar-system");
const tooltip = document.createElement("div");
tooltip.className = "astro-tooltip";
document.body.appendChild(tooltip);

document.querySelectorAll(".star, .planet, .mini-star").forEach((astro) => {
    astro.addEventListener("mouseenter", () => {
        tooltip.textContent = astro.dataset.label;
        tooltip.classList.add("visible");
    });

    astro.addEventListener("mousemove", (event) => {
        tooltip.style.left = `${event.clientX}px`;
        tooltip.style.top = `${event.clientY - 20}px`;
    });

    astro.addEventListener("mouseleave", () => {
        tooltip.classList.remove("visible");
    });
});

const orbitRadiusX = 340;
const orbitRadiusY = 180;

const defaultSpeed = 0.001;

let angleOffset = 0;
let currentSpeed = defaultSpeed;
let targetSpeed = defaultSpeed;

let isDragging = false;
let lastMouseX = 0;

solarSystem.addEventListener("mousedown", (event) => {
    if (event.button !== 0) return;

    isDragging = true;
    lastMouseX = event.clientX;
    targetSpeed = currentSpeed;
});

window.addEventListener("mousemove", (event) => {
    if (!isDragging) return;

    const deltaX = event.clientX - lastMouseX;
    lastMouseX = event.clientX;

    if (Math.abs(deltaX) < 2) {
        targetSpeed = 0;
        return;
    }

    targetSpeed = deltaX * -0.002;
});

window.addEventListener("mouseup", () => {
    isDragging = false;
    targetSpeed = defaultSpeed;
});

function animatePlanets() {
    currentSpeed += (targetSpeed - currentSpeed) * 0.08;
    angleOffset += currentSpeed;

    planets.forEach((planet, index) => {
        const angle = angleOffset + index * ((Math.PI * 2) / planets.length);

        const x = Math.cos(angle) * orbitRadiusX;
        const y = Math.sin(angle) * orbitRadiusY;

        const depth = (Math.sin(angle) + 1) / 2;
        const scale = 0.55 + depth * 0.9;

        planet.style.left = `calc(50% + ${x}px)`;
        planet.style.top = `calc(50% + ${y}px)`;
        const hoverBoost = planet.matches(":hover") ? 1.15 : 1;

        planet.style.transform = `translate(-50%, -50%) scale(${scale * hoverBoost})`;
        planet.style.zIndex = depth > 0.5 ? 20 : 5;
        planet.style.opacity = 0.65 + depth * 0.35;
    });

    requestAnimationFrame(animatePlanets);
}

animatePlanets();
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
    tooltip.classList.remove("visible");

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