"use client";

import { Header } from "@/components/navigation/header";
import { Card } from "@/components/ui/card";
import {
  mockTasks,
  mockIncidents,
  mockAudits,
  mockAspectImpacts,
} from "@/lib/mock-data";
import {
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  TrendingUp,
  Calendar,
  Users,
} from "lucide-react";
import Image from "next/image";

const Hero = () => {
  const pendingTasks = mockTasks.filter((t) => t.status !== "completed").length;
  const completedTasks = mockTasks.filter(
    (t) => t.status === "completed",
  ).length;
  const highRiskItems = mockAspectImpacts.filter(
    (a) => a.risk_level === "high",
  ).length;
  const openIncidents = mockIncidents.filter(
    (i) => i.status !== "resolved",
  ).length;
  const upcomingAudits = mockAudits.filter(
    (a) => a.status === "planned",
  ).length;
  const complianceScore = Math.round((completedTasks / mockTasks.length) * 100);

  const metrics = [
    {
      label: "Compliance Score",
      value: `${complianceScore}%`,
      icon: TrendingUp,
      color: "bg-primary",
      textColor: "text-primary",
    },
    {
      label: "Pending Tasks",
      value: pendingTasks,
      icon: Calendar,
      color: "bg-orange-400",
      textColor: "text-orange-400",
    },
    {
      label: "High Risk Items",
      value: highRiskItems,
      icon: AlertCircle,
      color: "bg-red-500",
      textColor: "text-red-500",
    },
    {
      label: "Open Incidents",
      value: openIncidents,
      icon: AlertCircle,
      color: "bg-orange-500",
      textColor: "text-orange-500",
    },
    {
      label: "Upcoming Audits",
      value: upcomingAudits,
      icon: ClipboardList,
      color: "bg-secondary",
      textColor: "text-secondary",
    },
    {
      label: "Completed Tasks",
      value: completedTasks,
      icon: CheckCircle2,
      color: "bg-accent",
      textColor: "text-accent",
    },
  ];

  return (
    <div>
      <div className="min-h-screen">
        <Header
          title="Dashboard"
          subtitle="Your Environmental Management System Overview"
        />

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {metrics.map(({ label, value, icon: Icon, color, textColor }) => (
              <Card
                key={label}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {label}
                    </p>
                    <p className={`text-3xl font-bold mt-2 ${textColor}`}>
                      {value}
                    </p>
                  </div>
                  <div className={`bg-white p-3 rounded-lg `}>
                    <Icon className={`w-6 h-6 ${textColor}`} />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">
                Recent Tasks
              </h2>
              <div className="space-y-3">
                {mockTasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        task.status === "completed"
                          ? "bg-accent"
                          : task.status === "in_progress"
                            ? "bg-primary"
                            : "bg-muted-foreground"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        {task.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Due: {new Date(task.due_date).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${
                        task.status === "completed"
                          ? "bg-accent/20 text-accent"
                          : task.status === "in_progress"
                            ? "bg-primary/20 text-primary"
                            : "bg-muted"
                      }`}
                    >
                      {task.status.replace("_", " ")}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">
                Recent Incidents
              </h2>
              <div className="space-y-3">
                {mockIncidents.slice(0, 3).map((incident) => (
                  <div
                    key={incident.id}
                    className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        incident.severity === "critical"
                          ? "bg-red-500"
                          : incident.severity === "high"
                            ? "bg-orange-500"
                            : incident.severity === "medium"
                              ? "bg-yellow-500"
                              : "bg-green-500"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        {incident.type}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(incident.date).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded capitalize ${
                        incident.severity === "critical"
                          ? "bg-red-500/20 text-red-500"
                          : incident.severity === "high"
                            ? "bg-orange-500/20 text-orange-500"
                            : incident.severity === "medium"
                              ? "bg-yellow-500/20 text-yellow-500"
                              : "bg-green-500/20 text-green-500"
                      }`}
                    >
                      {incident.severity}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">
              Upcoming Deadlines
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockTasks
                .filter((t) => t.status !== "completed")
                .map((task) => {
                  const daysUntilDue = Math.ceil(
                    (new Date(task.due_date).getTime() - new Date().getTime()) /
                      (1000 * 60 * 60 * 24),
                  );
                  return (
                    <div
                      key={task.id}
                      className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors"
                    >
                      <p className="font-medium text-foreground text-sm">
                        {task.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {daysUntilDue > 0
                          ? `${daysUntilDue} days left`
                          : "Overdue"}
                      </p>
                      <div className="mt-3 w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{
                            width: `${Math.max(0, Math.min(100, (daysUntilDue / 30) * 100))}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Hero;
