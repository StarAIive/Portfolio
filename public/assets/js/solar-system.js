const planets = document.querySelectorAll(".planet");
const solarSystem = document.querySelector(".solar-system");
const planetLabel = document.createElement("div");
const starLabel = document.createElement("div");

starLabel.className = "star-current-label";
starLabel.textContent = document.getElementById("profileImage").dataset.label;
solarSystem.appendChild(starLabel);

planetLabel.className = "planet-current-label";
solarSystem.appendChild(planetLabel);

const orbitRadiusX = window.innerWidth <= 768 ? 130 : 340;
const orbitRadiusY = window.innerWidth <= 768 ? 90 : 180;
const canHover = window.matchMedia("(hover: hover)").matches;
const labelOffsetY = window.innerWidth <= 480 ? 26 : 42;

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

    let frontPlanet = null;
    let frontDepth = 0;
    let frontX = 0;
    let frontY = 0;

    planets.forEach((planet, index) => {
        const angle = angleOffset + index * ((Math.PI * 2) / planets.length);

        const x = Math.cos(angle) * orbitRadiusX;
        const y = Math.sin(angle) * orbitRadiusY;

        const depth = (Math.sin(angle) + 1) / 2;
        const scale = 0.55 + depth * 0.9;

        planet.style.left = `calc(50% + ${x}px)`;
        planet.style.top = `calc(50% + ${y}px)`;

        const hoverBoost = canHover && planet.matches(":hover") ? 1.15 : 1;

        planet.style.transform = `translate(-50%, -50%) scale(${scale * hoverBoost})`;
        planet.style.zIndex = depth > 0.5 ? 20 : 5;
        planet.style.opacity = 0.65 + depth * 0.35;

        if (depth > frontDepth) {
            frontDepth = depth;
            frontPlanet = planet;
            frontX = x;
            frontY = y;
        }
    });

    if (frontPlanet && frontDepth > 0.88) {
        planetLabel.textContent = frontPlanet.dataset.label || frontPlanet.alt || "";

        planetLabel.style.left = `calc(50% + ${frontX}px)`;
        planetLabel.style.top = `calc(50% + ${frontY + labelOffsetY}px)`;
        planetLabel.classList.add("visible");
    } else {
        planetLabel.classList.remove("visible");
    }

    requestAnimationFrame(animatePlanets);
}

solarSystem.addEventListener("touchstart", (event) => {
    isDragging = true;
    lastMouseX = event.touches[0].clientX;
    targetSpeed = currentSpeed;
}, { passive: true });

window.addEventListener("touchmove", (event) => {
    if (!isDragging) return;

    const deltaX = event.touches[0].clientX - lastMouseX;
    lastMouseX = event.touches[0].clientX;

    if (Math.abs(deltaX) < 2) {
        targetSpeed = 0;
        return;
    }

    targetSpeed = deltaX * -0.008;
}, { passive: true });

window.addEventListener("touchend", () => {
    isDragging = false;
    targetSpeed = defaultSpeed;
});

animatePlanets();
