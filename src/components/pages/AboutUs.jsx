import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./AboutUs.css";

// 🧭 Ícono personalizado para los marcadores
const icon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [32, 32],
});

const storeLocations = [
  { name: "Santiago", coords: [-33.4489, -70.6693] },
  { name: "Puerto Montt", coords: [-41.4717, -72.9369] },
  { name: "Villarrica", coords: [-39.2856, -72.2279] },
  { name: "Nacimiento", coords: [-37.5021, -72.6668] },
  { name: "Viña del Mar", coords: [-33.0245, -71.5518] },
  { name: "Valparaíso", coords: [-33.0472, -71.6127] },
  { name: "Concepción", coords: [-36.8270, -73.0503] },
];

const AboutUs = ({ onBackToHome }) => {
  return (
    <div className="about-page">
      <button className="back-btn" onClick={onBackToHome}>⬅ Volver</button>

      <section className="about-section container">
        <h2>🌱 Sobre HuertoHogar</h2>
        <p>
          En <strong>HuertoHogar</strong> conectamos a las familias chilenas con los productores locales,
          promoviendo un estilo de vida saludable y sostenible. Ofrecemos productos
          frescos, orgánicos y de calidad, directo del campo a tu hogar.
        </p>
      </section>

      <section className="map-section container">
        <h3>📍 Nuestras Tiendas en Chile</h3>
        <MapContainer
          center={[-36.5, -71]}
          zoom={5.5}
          scrollWheelZoom={false}
          className="map"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          {storeLocations.map((store, index) => (
            <Marker key={index} position={store.coords} icon={icon}>
              <Popup>
                <strong>{store.name}</strong><br />
                🌿 Tienda HuertoHogar
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </section>
    </div>
  );
};

export default AboutUs;
