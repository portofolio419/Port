const kaart = L.map("kaart").setView([51.2304, 4.4168], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

L.marker([51.2304, 4.4168])
    .addTo(kaart)
    .bindPopup("AP Hogeschool Antwerpen - Campus Ellermanstraat")
    .openPopup();
