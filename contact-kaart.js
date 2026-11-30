
const kaart = L.map("kaart").setView([51.2535, 4.4505], 15);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

L.marker([51.2535, 4.4505])
    .addTo(kaart)
    .bindPopup("Merksem - Antwerpen")
    .openPopup();
