const html = document.documentElement;
const button = document.getElementById("themeToggle");
const themeToggleIcon = document.getElementById("themeToggleIcon");
const profileImage = document.getElementById("profileImage");

const initialIsDark = html.dataset.theme === "dark";
button.classList.toggle("active", initialIsDark);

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

    themeToggleIcon.src = isDark
        ? "/assets/images/dark_icon.png"
        : "/assets/images/light_icon.png";

    button.classList.toggle("active", !isDark);
});