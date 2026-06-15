<!DOCTYPE html>
<html lang="fr" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <title>Portfolio</title>
    <link rel="icon" href="/assets/images/favicon.ico">
    <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
    <video id="background-video" autoplay muted loop playsinline>
        <source src="/assets/videos/Background_video.mp4" type="video/mp4">
    </video>
    <main>
        <div class="solar-system">
            <img id="profileImage" class="star" draggable="false" src="/assets/images/profile-dark.png" alt="Photo de profil">

            <img class="planet planet-skills" draggable="false" src="/assets/images/Skills.png" alt="Skills">
            <img class="planet planet-projects" draggable="false" src="/assets/images/Projets.png" alt="Projets">
            <img class="planet planet-experience" draggable="false" src="/assets/images/Expérience.png" alt="Expérience">
            <img class="planet planet-contacts" draggable="false" src="/assets/images/Contacts.png" alt="Contacts">
        </div>

        <header class="topbar">

            <div class="brand">
                <h1>StarAlive</h1>
                <p>Portfolio personnel</p>
            </div>

            <div class="controls">
                <button id="themeToggle"></button>
                <button id="videoToggle"></button>
            </div>

        </header>
    </main>

    <script src="/assets/js/theme.js"></script>
</body>
</html>