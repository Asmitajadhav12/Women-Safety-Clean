import React from "react";
import { GoogleMap, LoadScript, Polygon, Marker } from "@react-google-maps/api";

// Map container style
const containerStyle = {
  width: "100%",
  height: "100vh",
};

// Center of Pune (Hinjewadi area)
const center = {
  lat: 18.5917,
  lng: 73.7348,
};

// ✅ Safe zones (green polygons)
const safeZones = [
  {
    name: "I²IT",
    coords: [
      { lat: 18.5922, lng: 73.7335 },
      { lat: 18.5912, lng: 73.7335 },
      { lat: 18.5912, lng: 73.7360 },
      { lat: 18.5922, lng: 73.7360 },
    ],
  },
  {
    name: "Blue Ridge Township",
    coords: [
      { lat: 18.5770, lng: 73.7385 },
      { lat: 18.5745, lng: 73.7385 },
      { lat: 18.5745, lng: 73.7425 },
      { lat: 18.5770, lng: 73.7425 },
    ],
  },
  {
    name: "Megapolis Township",
    coords: [
      { lat: 18.6005, lng: 73.6990 },
      { lat: 18.5980, lng: 73.6990 },
      { lat: 18.5980, lng: 73.7020 },
      { lat: 18.6005, lng: 73.7020 },
    ],
  },
  {
    name: "Wakad",
    coords: [
      { lat: 18.5995, lng: 73.7610 },
      { lat: 18.5965, lng: 73.7610 },
      { lat: 18.5965, lng: 73.7650 },
      { lat: 18.5995, lng: 73.7650 },
    ],
  },
  {
    name: "Tathawade",
    coords: [
      { lat: 18.6275, lng: 73.7360 },
      { lat: 18.6245, lng: 73.7360 },
      { lat: 18.6245, lng: 73.7400 },
      { lat: 18.6275, lng: 73.7400 },
    ],
  },
  {
    name: "Baner",
    coords: [
      { lat: 18.5605, lng: 73.7845 },
      { lat: 18.5575, lng: 73.7845 },
      { lat: 18.5575, lng: 73.7875 },
      { lat: 18.5605, lng: 73.7875 },
    ],
  },
  {
    name: "Balewadi",
    coords: [
      { lat: 18.5655, lng: 73.7680 },
      { lat: 18.5625, lng: 73.7680 },
      { lat: 18.5625, lng: 73.7720 },
      { lat: 18.5655, lng: 73.7720 },
    ],
  },
  {
    name: "Hinjewadi Phase 1 (IT Park)",
    coords: [
      { lat: 18.5925, lng: 73.7375 },
      { lat: 18.5895, lng: 73.7375 },
      { lat: 18.5895, lng: 73.7410 },
      { lat: 18.5925, lng: 73.7410 },
    ],
  },
  {
    name: "Ravet",
    coords: [
      { lat: 18.6525, lng: 73.7550 },
      { lat: 18.6495, lng: 73.7550 },
      { lat: 18.6495, lng: 73.7590 },
      { lat: 18.6525, lng: 73.7590 },
    ],
  },
  {
    name: "Pimple Saudagar",
    coords: [
      { lat: 18.6040, lng: 73.7980 },
      { lat: 18.6010, lng: 73.7980 },
      { lat: 18.6010, lng: 73.8015 },
      { lat: 18.6040, lng: 73.8015 },
    ],
  },
  {
    name: "Thergaon",
    coords: [
      { lat: 18.6280, lng: 73.7700 },
      { lat: 18.6250, lng: 73.7700 },
      { lat: 18.6250, lng: 73.7730 },
      { lat: 18.6280, lng: 73.7730 },
    ],
  },
];

// 🔴 Hotspot zones (red polygons)
const hotspots = [
  {
    name: "Marunji Village",
    coords: [
      { lat: 18.6145, lng: 73.7140 },
      { lat: 18.6125, lng: 73.7140 },
      { lat: 18.6125, lng: 73.7170 },
      { lat: 18.6145, lng: 73.7170 },
    ],
  },
  {
    name: "Maan Village",
    coords: [
      { lat: 18.5965, lng: 73.7070 },
      { lat: 18.5935, lng: 73.7070 },
      { lat: 18.5935, lng: 73.7100 },
      { lat: 18.5965, lng: 73.7100 },
    ],
  },
  {
    name: "Hinjewadi Phase 3 (outskirts)",
    coords: [
      { lat: 18.5905, lng: 73.6935 },
      { lat: 18.5880, lng: 73.6935 },
      { lat: 18.5880, lng: 73.6965 },
      { lat: 18.5905, lng: 73.6965 },
    ],
  },
  {
    name: "Hinjewadi Chowk",
    coords: [
      { lat: 18.5925, lng: 73.7405 },
      { lat: 18.5905, lng: 73.7405 },
      { lat: 18.5905, lng: 73.7430 },
      { lat: 18.5925, lng: 73.7430 },
    ],
  },
];

const MapWithZones: React.FC = () => {
  return (
    <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={13}>
        {/* Safe Zones (Green) */}
        {safeZones.map((zone, index) => (
          <Polygon
            key={`safe-${index}`}
            paths={zone.coords}
            options={{
              fillColor: "green",
              fillOpacity: 0.35,
              strokeColor: "darkgreen",
              strokeOpacity: 0.8,
              strokeWeight: 2,
            }}
          />
        ))}

        {/* Hotspots (Red) */}
        {hotspots.map((zone, index) => (
          <Polygon
            key={`hot-${index}`}
            paths={zone.coords}
            options={{
              fillColor: "red",
              fillOpacity: 0.35,
              strokeColor: "darkred",
              strokeOpacity: 0.8,
              strokeWeight: 2,
            }}
          />
        ))}

        {/* Marker for current location (Pune center for now) */}
        <Marker position={center} label="📍 You" />
      </GoogleMap>
    </LoadScript>
  );
};

export default MapWithZones;
