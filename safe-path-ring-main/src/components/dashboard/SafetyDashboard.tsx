import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, AlertTriangle, Clock, MapPin } from "lucide-react";

interface Alert {
  id: string;
  user: string;
  status: "Active" | "Resolved" | "Monitoring";
  severity: "Critical" | "High" | "Medium" | "Low";
  type: string;
  location: string;
  timestamp: string;
}

interface SafetyDashboardProps {
  activeUsers?: number;
  activeAlerts?: number;
  criticalAlerts?: number;
  responseTime?: string;
  coverageAreas?: number;
  liveAlerts?: Alert[];
}

const SafetyDashboard: React.FC<SafetyDashboardProps> = ({
  activeUsers = 0,
  activeAlerts = 0,
  criticalAlerts = 0,
  responseTime = "0s",
  coverageAreas = 0,
  liveAlerts = [],
}) => {
  return (
    <div className="space-y-6 mt-4">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" /> Active Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h2 className="text-xl font-bold">{activeUsers}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" /> Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h2 className="text-xl font-bold">{activeAlerts}</h2>
            {criticalAlerts > 0 && (
              <Badge variant="destructive">{criticalAlerts} Critical</Badge>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" /> Response Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h2 className="text-xl font-bold">{responseTime}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" /> Coverage Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h2 className="text-xl font-bold">{coverageAreas}</h2>
          </CardContent>
        </Card>
      </div>

      {/* Live Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Live Alerts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 max-h-64 overflow-y-auto">
          {liveAlerts.length === 0 ? (
            <p className="text-muted-foreground">No live alerts currently.</p>
          ) : (
            liveAlerts.map(alert => (
              <div key={alert.id} className="p-2 bg-secondary rounded-lg flex justify-between items-center">
                <div>
                  <p className="font-medium">{alert.user}</p>
                  <p className="text-sm text-muted-foreground">
                    {alert.type} • {alert.location}
                  </p>
                </div>
                <Badge variant={alert.severity === "Critical" ? "destructive" : "default"}>
                  {alert.status} • {alert.severity}
                </Badge>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Placeholder for Charts / Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Charts and AI monitoring will appear here.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SafetyDashboard;
