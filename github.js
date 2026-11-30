const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("https://api.github.com/users/portofolio419/repos?sort=updated&per_page=6")
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        return Promise.reject(response.status);
    })
    .then(repositories => {
        melding.textContent = "";

        for (const repository of repositories) {
            const kaartje = sjabloon.content.cloneNode(true);
            kaartje.querySelector('[data-veld="naam"]').textContent = repository.name;
            kaartje.querySelector('[data-veld="beschrijving"]').textContent = repository.description || "Geen beschrijving beschikbaar.";
            kaartje.querySelector('[data-veld="taal"]').textContent = "Programmeertaal: " + (repository.language || "Niet opgegeven");
            const link = kaartje.querySelector('[data-veld="link"]');
            link.href = repository.html_url;
            lijst.append(kaartje);
        }

        if (repositories.length === 0) {
            melding.textContent = "Er zijn geen openbare repositories gevonden.";
        }
    })
    .catch(fout => {
        melding.textContent = "De GitHub-gegevens konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen van GitHub:", fout);
    });
