const tooltip = document.createElement("div");
tooltip.className = "astro-tooltip";
document.body.appendChild(tooltip);

window.astroTooltip = tooltip;

document.querySelectorAll(".star, .planet, .mini-star, .cv-download").forEach((astro) => {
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
