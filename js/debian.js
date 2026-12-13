const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("https://endoflife.date/api/v1/products/debian")
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        return Promise.reject(response.status);
    })
    .then(data => {
        melding.textContent = "";

        for (const versie of data.result.releases.slice(0, 4)) {
            const kaartje = sjabloon.content.cloneNode(true);
            const status = kaartje.querySelector('[data-veld="status"]');

            kaartje.querySelector('[data-veld="naam"]').textContent = "Debian " + versie.label;
            kaartje.querySelector('[data-veld="laatste"]').textContent = "Laatste versie: " + versie.latest.name;

            if (versie.isEol) {
                status.textContent = "Niet meer ondersteund sinds " + versie.eolFrom + ".";
            } else {
                status.textContent = "Nog ondersteund tot " + versie.eolFrom + ".";
            }

            lijst.append(kaartje);
        }

        if (data.result.releases.length === 0) {
            melding.textContent = "Er zijn geen Debian-versies gevonden.";
        }
    })
    .catch(fout => {
        melding.textContent = "De Debian-gegevens konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen van Debian:", fout);
    });
