let map = L.map('map').setView([0, 0], 2);

// Capa base (mapa)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

let marker;
let polyline = L.polyline([], { color: 'red' }).addTo(map);
let watchId = null;
let historyList = document.getElementById("history");

// Iniciar seguimiento
document.getElementById("start").addEventListener("click", () => {
  if (navigator.geolocation) {
    watchId = navigator.geolocation.watchPosition(
      (pos) => {
        let lat = pos.coords.latitude;
        let lon = pos.coords.longitude;

        // marcador
        if (!marker) {
          marker = L.marker([lat, lon]).addTo(map);
        } else {
          marker.setLatLng([lat, lon]);
        }

        // mover mapa
        map.setView([lat, lon], 16);

        // historial
        let li = document.createElement("li");
        li.textContent = `Lat: ${lat.toFixed(5)}, Lon: ${lon.toFixed(5)}`;
        historyList.appendChild(li);

        // recorrido
        polyline.addLatLng([lat, lon]);
      },
      (error) => {
        alert("Error: " + error.message);
      },
      { enableHighAccuracy: true }
    );
  } else {
    alert("Tu navegador no soporta geolocalización.");
  }
});

// Detener
document.getElementById("stop").addEventListener("click", () => {
  if (watchId) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
    alert("Seguimiento detenido");
  }
});

// Limpiar
document.getElementById("clear").addEventListener("click", () => {
  historyList.innerHTML = "";
  polyline.setLatLngs([]);
  if (marker) {
    map.removeLayer(marker);
    marker = null;
  }
});
