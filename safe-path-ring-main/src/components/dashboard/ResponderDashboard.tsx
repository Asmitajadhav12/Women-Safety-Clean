import React from "react";

const responders = [
  { name: "Responder A", task: "Handling SOS at Manhattan" },
  { name: "Responder B", task: "Monitoring alerts in Queens" },
];

const ResponderDashboard: React.FC = () => {
  return (
    <div className="p-4 border rounded-lg shadow-md">
      <h2 className="font-bold mb-4">Responders</h2>
      <ul className="space-y-2">
        {responders.map((r, idx) => (
          <li key={idx}>
            <span className="font-bold">{r.name}</span> – {r.task}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        SLA: 90% alerts responded under 3 min
      </p>
    </div>
  );
};

export default ResponderDashboard;
