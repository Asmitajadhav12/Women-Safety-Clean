import React from "react";

const hotspots = [
  { area: "Hinjewadi Chowk", count: 12 },
  { area: "Marunji Village", count: 8 },
  { area: "Phase 3 Outskirts", count: 6 },
];

const HotspotReports: React.FC = () => {
  return (
    <div className="p-4 border rounded-lg shadow-md">
      <h2 className="font-bold mb-4">Top Hotspots</h2>
      <ul className="space-y-2">
        {hotspots.map((h, idx) => (
          <li key={idx} className="flex justify-between">
            <span>{h.area}</span>
            <span className="font-bold">{h.count} alerts</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HotspotReports;
