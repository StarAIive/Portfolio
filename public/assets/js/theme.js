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
