const html = document.documentElement;
const knop = document.getElementById("modus-knop");

function zetModus(donker) {
  html.classList.toggle("dark", donker);
  if (knop) {
    knop.textContent = donker ? "Lichte modus" : "Donkere modus";
  }
}

// begin met de bewaarde keuze, of anders met de keuze van het toestel
const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

// wissel en bewaar de keuze bij een klik
if (knop) {
  knop.addEventListener("click", () => {
    const donker = !html.classList.contains("dark");
    zetModus(donker);
    localStorage.setItem("modus", donker ? "donker" : "licht");
  });
}
