const map = L.map('map').setView([20.5937, 78.9629], 5);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

fetch('http://localhost:5000/api/facilities')
    .then(res => res.json())
    .then(data => {
        data.forEach(f => {
            L.marker([f.latitude, f.longitude])
              .addTo(map)
              .bindPopup(`<b>${f.name}</b><br>${f.address}`);
        });
    });