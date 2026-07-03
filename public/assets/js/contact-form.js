function initContactForm() {
    const form = document.getElementById("contact-form");

    if (!form) return;

    const status = document.getElementById("contact-status");
    const button = form.querySelector("button");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        status.textContent = "";
        button.disabled = true;
        button.textContent = "TRANSMISSION...";

        const formData = new FormData(form);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                status.textContent = "✓ Message transmis avec succès.";
                form.reset();
            } else {
                status.textContent = "Erreur lors de l'envoi du message.";
            }

        } catch (error) {
            console.error(error);
            status.textContent = "Impossible de contacter le serveur.";
        }

        button.disabled = false;
        button.textContent = "TRANSMETTRE";
    });
}