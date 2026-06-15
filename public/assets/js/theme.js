const html = document.documentElement;
const button = document.getElementById("themeToggle");
const profileImage = document.getElementById("profileImage");

button.addEventListener("click", () => {
    const isDark = html.dataset.theme === "dark";

    html.dataset.theme = isDark ? "light" : "dark";

    profileImage.src = isDark
        ? "/assets/images/profile-light.png"
        : "/assets/images/profile-dark.png";

    button.textContent = isDark
        ? ""
        : "";
});

const video = document.getElementById("background-video");
const videoToggle = document.getElementById("videoToggle");

videoToggle.addEventListener("click", () => {
    video.classList.toggle("video-hidden");

    if (video.classList.contains("video-hidden")) {
        videoToggle.textContent = "";
    } else {
        videoToggle.textContent = "";
    }
});

const planets = document.querySelectorAll(".planet");
const solarSystem = document.querySelector(".solar-system");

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