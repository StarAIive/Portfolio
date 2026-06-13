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
        ? "Passer en thème sombre"
        : "Passer en thème clair";
});