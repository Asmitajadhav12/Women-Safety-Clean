import React from "react";

const recentAlerts = [
  { user: "Alice", location: "NYC", type: "SOS", severity: "High", status: "Resolved", response: "2s" },
  { user: "Jane", location: "Brooklyn", type: "Gesture", severity: "Medium", status: "Monitoring", response: "5s" },
];

const RecentAlerts: React.FC = () => {
  return (
    <div className="p-4 border rounded-lg shadow-md">
      <h2 className="font-bold mb-4">Recent Alerts (24 hrs)</h2>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b">
            <th>User</th>
            <th>Location</th>
            <th>Type</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Response</th>
          </tr>
        </thead>
        <tbody>
          {recentAlerts.map((a, idx) => (
            <tr key={idx} className="border-b">
              <td>{a.user}</td>
              <td>{a.location}</td>
              <td>{a.type}</td>
              <td>{a.severity}</td>
              <td>{a.status}</td>
              <td>{a.response}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentAlerts;
