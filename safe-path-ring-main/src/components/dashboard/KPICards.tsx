import React from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

const KPICards: React.FC = () => {
  const stats = [
    { title: "Active Users", value: "1,247", change: "+12% from last week" },
    { title: "Active Alerts", value: "8", change: "2 critical" },
    { title: "Response Time", value: "2.3s", change: "Excellent" },
    { title: "Coverage Areas", value: "15", change: "NYC Metro" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <Card key={idx} className="p-4 shadow-md">
          <CardTitle className="text-lg">{stat.title}</CardTitle>
          <CardContent>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default KPICards;
