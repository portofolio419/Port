const melding = document.getElementById("melding");
const lijst = document.getElementById("projecten");
const sjabloon = document.getElementById("sjabloon");

fetch("json/projecten.json")
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        return Promise.reject(response.status);
    })
    .then(data => {
        lijst.replaceChildren();

        if (data.projecten.length === 0) {
            melding.textContent = "Er zijn nog geen projecten beschikbaar.";
            return;
        }

        melding.textContent = "";

        for (const project of data.projecten) {
            const kaartje = sjabloon.content.cloneNode(true);
            const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
            afbeelding.src = project.afbeelding;
            afbeelding.alt = project.alt;
            afbeelding.width = project.breedte;
            afbeelding.height = project.hoogte;
            kaartje.querySelector('[data-veld="titel"]').textContent = project.titel;
            kaartje.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;
            const link = kaartje.querySelector('[data-veld="link"]');
            link.href = project.link;
            link.textContent = "Lees meer over " + project.titel;
            lijst.append(kaartje);
        }
    })
    .catch(fout => {
        melding.textContent = "De projecten konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen van de projecten:", fout);
    });
