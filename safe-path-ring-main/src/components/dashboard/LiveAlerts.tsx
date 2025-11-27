import React from "react";

const alerts = [
  {
    name: "Sarah J.",
    status: "Active",
    severity: "Critical",
    type: "SOS Button",
    location: "Manhattan, NY",
    time: "23/09/2025, 21:38:36",
  },
  {
    name: "Emily R.",
    status: "Resolved",
    severity: "High",
    type: "Ring Gesture",
    location: "Brooklyn, NY",
    time: "23/09/2025, 21:25:36",
  },
  {
    name: "Maria L.",
    status: "Monitoring",
    severity: "Medium",
    type: "Lone Detection",
    location: "Queens, NY",
    time: "23/09/2025, 20:40:36",
  },
];

const LiveAlerts: React.FC = () => {
  return (
    <div className="space-y-4">
      {alerts.map((alert, idx) => (
        <div key={idx} className="p-4 border rounded-lg shadow-sm">
          <p className="font-bold">{alert.name}</p>
          <p>
            {alert.status} | {alert.severity} | {alert.type}
          </p>
          <p className="text-sm text-muted-foreground">
            {alert.location} • {alert.time}
          </p>
        </div>
      ))}
    </div>
  );
};

export default LiveAlerts;
