/**
 * Leaflet map centred on a gallery's latitude/longitude, with a marker.
 * @owner Jordan
 * Props
 * - gallery: gallery row (uses latitude, longitude, galleryName)
 * Renders nothing when the gallery has no coordinates.
 */
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Leaflet's default marker looks up its image paths at runtime, which breaks under Vite; pass the bundled URLs instead.
const icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function GalleryMap({ gallery }) {
  const position = [Number(gallery.latitude), Number(gallery.longitude)];
  if (gallery.latitude == null || gallery.longitude == null || position.some(Number.isNaN)) return null;

  return (
    // key remounts the map when the gallery changes, since MapContainer ignores later center changes
    <MapContainer
      key={gallery.galleryId}
      center={position}
      zoom={15}
      scrollWheelZoom={false}
      className="z-0 h-72 w-full rounded-box border border-base-300"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position} icon={icon}>
        <Popup>{gallery.galleryName}</Popup>
      </Marker>
    </MapContainer>
  );
}
