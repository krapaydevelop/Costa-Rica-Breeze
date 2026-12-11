"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const TILE_ATTRIBUTION = "&copy; OpenStreetMap contributors";
const VENUE_COORDINATES: [number, number] = [0.3444968, 32.5690576];

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon.src,
  iconRetinaUrl: markerIcon2x.src,
  shadowUrl: markerShadow.src,
});

export function VenueMap() {
  return (
    <div
      role="region"
      aria-label="Map showing Costa Rica Breeze Leisure Restaurant & Bar at Makerere Kavule, Kampala"
      className="h-[420px] w-full md:h-[520px]"
    >
      <MapContainer
        center={VENUE_COORDINATES}
        zoom={17}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer attribution={TILE_ATTRIBUTION} url={TILE_URL} />
        <Marker position={VENUE_COORDINATES}>
          <Popup>
            Costa Rica Breeze Leisure Restaurant &amp; Bar
            <br />
            Makerere Kavule, After Bombo Road Roundabout,
            <br />
            Next to Tosha Petrol Station, Kampala
            <br />
            +256 774 313 967
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
