import React from "react";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const incidentData = [
  { name: "SOS", value: 40 },
  { name: "Lone Detection", value: 30 },
  { name: "Gesture", value: 20 },
  { name: "Other", value: 10 },
];

const trendData = [
  { day: "Mon", incidents: 5 },
  { day: "Tue", incidents: 8 },
  { day: "Wed", incidents: 6 },
  { day: "Thu", incidents: 10 },
  { day: "Fri", incidents: 12 },
];

const COLORS = ["#FF0000", "#FF8800", "#00C49F", "#8884d8"];

const AnalyticsCharts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="p-4 border rounded-lg shadow-md">
        <h2 className="font-bold mb-4">Incident Breakdown</h2>
        <PieChart width={300} height={250}>
          <Pie data={incidentData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
            {incidentData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </div>

      <div className="p-4 border rounded-lg shadow-md">
        <h2 className="font-bold mb-4">Daily Incident Trend</h2>
        <LineChart width={400} height={250} data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="incidents" stroke="#FF0000" />
        </LineChart>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
