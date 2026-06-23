<!DOCTYPE html>
<html lang="fr" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <title>Portfolio</title>
    <link rel="icon" href="/assets/images/favicon.ico">
    <link rel="stylesheet" href="assets/css/variables.css">
    <link rel="stylesheet" href="assets/css/base.css">
    <link rel="stylesheet" href="assets/css/background.css">
    <link rel="stylesheet" href="assets/css/topbar.css">
    <link rel="stylesheet" href="assets/css/solar-system.css">
    <link rel="stylesheet" href="assets/css/planet-scene.css">
    <link rel="stylesheet" href="assets/css/holo-screen.css">
    <link rel="stylesheet" href="assets/css/navigation.css">
    <link rel="stylesheet" href="assets/css/tooltip.css">
    <link rel="stylesheet" href="assets/css/contact-form.css">
    <link rel="stylesheet" href="assets/css/skills.css">
</head>
<body>
    <video id="background-video" autoplay muted loop playsinline>
        <source src="/assets/videos/Background_video.mp4" type="video/mp4">
    </video>
    <main>
        <div class="solar-system">
            <img id="profileImage" class="star" draggable="false"
                src="/assets/images/profile-dark.png"
                alt="Photo de profil"
                data-label="Cliquer pour voir le profil">

           <img class="planet planet-skills" draggable="false"
                src="/assets/images/Skills.png"
                alt="Skills"
                data-label="Compétences"
                data-scene-type="skills"
                data-scene-planet="/assets/images/planet_skill.png">

            <img class="planet planet-projects" draggable="false"
                src="/assets/images/Projets.png"
                alt="Projets"
                data-label="Projets"
                data-scene-type="projects">

            <img class="planet planet-experience" draggable="false"
                src="/assets/images/Expérience.png"
                alt="Expérience"
                data-label="Expériences"
                data-scene-type="experience"
                data-scene-planet="/assets/images/planet_experience.png">

            <img class="planet planet-contacts" draggable="false"
                src="/assets/images/Contacts.png"
                alt="Contacts"
                data-label="Contacts"
                data-scene-type="contacts"
                data-scene-planet="/assets/images/planet_contact.png">
        </div>
    </main>
    <img
        id="miniStar"
        src="/assets/images/profile-dark.png"
        alt="Retour accueil"
        class="mini-star"
        data-label="Retourner voir la galaxie">
    <header class="topbar">

            <div class="brand">
                <h1>StarAlive</h1>
                <p>Portfolio personnel</p>
            </div>

            <div class="controls">
                <button id="themeToggle" class="switch-button" type="button">
                    <img id="themeToggleIcon" src="/assets/images/light_icon.png" alt="Changer le thème">
                </button>

                <button id="videoToggle" class="switch-button" type="button">
                    <img id="videoToggleIcon" src="/assets/images/stars_icon.png" alt="Afficher ou cacher les étoiles">
                </button>
            </div>

        </header>
    <div id="planetScene" class="planet-scene">
        <img src="/assets/images/Milky_way.png" alt="" class="transition-space-bg">
        <img
            id="scenePlanet"
            src="/assets/images/planet_experience.png"
            alt=""
            class="scene-planet">
        <div id="projectPlanet" class="project-planet">
            <div class="project-layer project-layer-back"></div>
            <div class="project-layer project-layer-front"></div>
        </div>
    </div>
    <section class="holo-screen" id="holoScreen">
        
        <div class="holo-line"></div>
        <button id="prevProject" class="arrow left-arrow">
            ◀
        </button>

        <button id="nextProject" class="arrow right-arrow">
            ▶
        </button>
        <div class="holo-panel">
            <h2></h2>
            <div class="holo-content">
                <p></p>
            </div>
        </div>
    <button id="profileBackButton" class="profile-back-button" type="button">
                Retourner voir la galaxie
    </button>
        
    </section>
    <script src="/assets/js/theme.js"></script>
    <script src="/assets/js/background-toggle.js"></script>
    <script src="/assets/js/tooltip.js"></script>
    <script src="/assets/js/solar-system.js"></script>
    <script src="/assets/js/planet-scene.js"></script>
</body>
</html>