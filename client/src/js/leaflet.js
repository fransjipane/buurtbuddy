import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import 'leaflet.awesome-markers/dist/leaflet.awesome-markers.css'; // Importeer de CSS
import 'leaflet.awesome-markers/dist/leaflet.awesome-markers'; // Importeer de bibliotheek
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

      const locationMarker = L.AwesomeMarkers.icon({
        icon: 'user', // Font Awesome icon
        markerColor: 'red', // kleur van de marker
        prefix:"fa"
      });

      // Voeg een marker toe op de huidige locatie
      L.marker([latitude, longitude], {icon: locationMarker})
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

 // Function to get coordinates from Nominatim
 async function getCoordinates(address) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1&addressdetails=1`;
  try {
      const response = await fetch(url);
      if (!response.ok) {
          throw new Error('Network response was not ok ' + response.statusText);
      }
      const data = await response.json();
      if (data.length > 0) {
          return {
              lat: data[0].lat,
              lon: data[0].lon,
              display_name: data[0].display_name
          };
      } else {
          throw new Error('Address not found');
      }
  } catch (error) {
      console.error('Error fetching the coordinates:', error);
      throw error;
  }
}

// Function to add a marker
async function addMarker(address, link) {
  try {
      const coords = await getCoordinates(address);
      const popupContent = `<div class="marker-popup">
      <p>Voornaam naam</p>
      <p>Leeftijd: 20 </p>
      <p>Ondersteunt bij: Sociaal contact</p>
      </div>
      <a href="#">Lees meer</a>`;

      const buddyMarker = L.AwesomeMarkers.icon({
        icon: 'person', // Font Awesome icon
        markerColor: 'darkblue', // kleur van de marker
        prefix:"fa"
      });


      L.marker([coords.lat, coords.lon], {icon: buddyMarker}).addTo(map)
          .bindPopup(popupContent)
          .openPopup();
      map.setView([coords.lat, coords.lon], 13);
  } catch (error) {
      console.error('Error adding the marker:', error);
  }
}

// Example usage
addMarker('Eigenaarsstraat 45, Turnhout, 2460, Belgium', 'https://example.com/eiffel-tower');
