import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MapView() {
return (
<MapContainer
center={[52.2297, 21.0122]}
zoom={13}
style={{
height: "500px",
width: "100%",
}}
>
<TileLayer
attribution="&copy; OpenStreetMap contributors"
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>
</MapContainer>
);
}

export default MapView;
