const video = document.getElementById("background-video");
const videoToggle = document.getElementById("videoToggle");
const videoToggleIcon = document.getElementById("videoToggleIcon");

const initialIsHidden = video.classList.contains("video-hidden");
videoToggle.classList.toggle("active", initialIsHidden);

videoToggle.addEventListener("click", () => {
    const isHidden = video.classList.toggle("video-hidden");

    const milkyWay = document.querySelector(".transition-space-bg");

    if (milkyWay) {
        milkyWay.classList.toggle("video-hidden", isHidden);
    }

    videoToggleIcon.src = isHidden
        ? "/assets/images/no_stars_icon.png"
        : "/assets/images/stars_icon.png";

    videoToggle.classList.toggle("active", isHidden);
});