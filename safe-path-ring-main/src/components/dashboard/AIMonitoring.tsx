import React from "react";

const AIMonitoring: React.FC = () => {
  return (
    <div className="p-4 border rounded-lg shadow-md">
      <h2 className="font-bold mb-4">AI Monitoring Insights</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Lone woman detected after 11 PM: 5 cases</li>
        <li>Suspicious gestures detected: 3 cases</li>
        <li>2 camera zones flagged for low light</li>
      </ul>
    </div>
  );
};

export default AIMonitoring;
