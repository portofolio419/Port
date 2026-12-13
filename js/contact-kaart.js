const kaart = L.map("kaart").setView([51.2304, 4.4168], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logo = L.icon({
    iconUrl: "images/logo-marker.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.marker([51.2304, 4.4168], {
    icon: logo,
    alt: "AP Hogeschool Antwerpen - Campus Ellermanstraat",
    title: "AP Hogeschool Antwerpen - Campus Ellermanstraat"
})
    .addTo(kaart)
    .bindPopup("AP Hogeschool Antwerpen - Campus Ellermanstraat")
    .openPopup();
