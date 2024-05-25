import L from "leaflet";

// Maak een kaart en stel de standaard zichtpositie in
const map = L.map("map");

// Voeg een OpenStreetMap-tegellaag toe
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// Selecteer de kaart en de overlay
const mapDiv = document.querySelector("#map");
const overlay = document.querySelector("#overlay");

// Vraag om de huidige locatie van de gebruiker
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      map.setView([latitude, longitude], 13);

      // Voeg een marker toe op de huidige locatie
      L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup("Dit is jouw locatie!")
    },
    () => {
      mapDiv.style.display = "none"; 
      overlay.style.display = "flex";
    }
  );
} else {
  mapDiv.style.display = "none";
  overlay.style.display = "flex";
}
