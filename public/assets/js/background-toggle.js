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
