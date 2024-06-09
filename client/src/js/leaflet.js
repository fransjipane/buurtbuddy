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

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      map.setView([latitude, longitude], 13);

      const locationMarker = L.AwesomeMarkers.icon({
        icon: 'user', 
        markerColor: 'red',
        prefix:"fa"
      });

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

 export const getCoordinates = async function(address) {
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
      }
  } catch (error) {
      console.error('Error fetching the coordinates:', error);
      throw error;
  }
}

export const addMarker = async function(buddy, address) {
  try {
      const coords = await getCoordinates(address);
      const popupContent = `<div class="marker-popup">
      <p>${buddy.vnaam} ${buddy.naam}</p>
      <p>Leeftijd: ${buddy.leeftijd} </p>
      <p>Ondersteunt bij: ${buddy.type.toLowerCase()}</p>
      </div>
      <a href="/buddys/buddy/?id=${buddy.id}">Lees meer</a>`;

      const buddyMarker = L.AwesomeMarkers.icon({
        icon: 'person',
        markerColor: 'darkblue',
        prefix:"fa"
      });


      L.marker([coords.lat, coords.lon], {icon: buddyMarker}).addTo(map)
          .bindPopup(popupContent)
      map.setView([coords.lat, coords.lon], 13);
  } catch (error) {
      console.error('Error adding the marker:', error);
  }
}

export default map;