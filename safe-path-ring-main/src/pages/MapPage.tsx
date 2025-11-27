// src/pages/MapPage.tsx
import React from "react";
import MapWithZones from "@/components/MapWithZones";

const MapPage = () => {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Women Safety Map</h1>
      <MapWithZones />
    </div>
  );
};

export default MapPage;
