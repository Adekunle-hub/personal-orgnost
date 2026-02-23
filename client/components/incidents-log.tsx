"use client";

import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Incident, mockIncidents } from "@/lib/mock-data";
import { Plus, AlertTriangle, Eye, Edit2, Trash2, Search } from "lucide-react";
import IncidentForm from "./incident-form";

const IncidentLog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("");
  const [incidents, setIncidents] = useState(mockIncidents);
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [showIncidentForm, setShowIncidentForm] = useState(false);
  const [editingIncident, setEditingIncident] = useState<Incident | null>(null);

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      incident.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity =
      selectedSeverity === "" || incident.severity === selectedSeverity;
    const matchesStatus =
      selectedStatus === "" || incident.status === selectedStatus;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const deleteIncident = (id: string) => {
    setIncidents((prevIncidents) =>
      prevIncidents.filter((incident) => incident.id !== id),
    );
  };


  const editIncident = (id: string) => {
    const incidentToEdit = incidents.find((incident) => incident.id === id);
    if (incidentToEdit) {
      setEditingIncident(incidentToEdit);
      setShowIncidentForm(true);
    }
  }

  const saveIncidentForm =(updatedIncident: Incident)=>{
    setIncidents((prevIncidents) => 
      prevIncidents.map((incident) => 
        incident.id === updatedIncident.id ? updatedIncident : incident
      )
    );
    setEditingIncident(null);
    setShowIncidentForm(false)
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-red-600";
      case "high":
        return "text-orange-600";
      case "medium":
        return "text-yellow-600";
      case "low":
        return "text-green-600";
    }
  };

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/10 border-red-500/30";
      case "high":
        return "bg-orange-500/10 border-orange-500/30";
      case "medium":
        return "bg-yellow-500/10 border-yellow-500/30";
      case "low":
        return "bg-green-500/10 border-green-500/30";
    }
  };

  const incidentStats = {
    total: incidents.length,
    resolved: incidents.filter((i) => i.status === "resolved").length,
    investigating: incidents.filter((i) => i.status === "investigating")
      .length,
    reported: incidents.filter((i) => i.status === "reported").length,
  };

  return (
    <div className="min-h-screen">
      <Header
        title="Incidents"
        subtitle="Report and track environmental incidents"
      />

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Incidents",
              value: incidentStats.total,
              color: "text-foreground",
            },
            {
              label: "Reported",
              value: incidentStats.reported,
              color: "text-orange-600",
            },
            {
              label: "Investigating",
              value: incidentStats.investigating,
              color: "text-yellow-600",
            },
            {
              label: "Resolved",
              value: incidentStats.resolved,
              color: "text-accent",
            },
          ].map(({ label, value, color }) => (
            <Card key={label} className="p-4">
              <p className="text-sm font-medium text-muted-foreground">
                {label}
              </p>
              <p className={`text-2xl font-bold mt-2 ${color}`}>{value}</p>
            </Card>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search incidents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="">All Status</option>
              <option value="reported">Reported</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
            </select>
            <Button
              onClick={() => setShowIncidentForm(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
            >
              <Plus className="w-4 h-4" />
              Report Incident
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredIncidents.length > 0 ? (
            filteredIncidents.map((incident) => (
              <Card
                key={incident.id}
                className={`p-6 border-l-4 hover:shadow-md transition-shadow ${getSeverityBg(incident.severity)}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle
                        className={`w-5 h-5 ${getSeverityIcon(incident.severity)}`}
                      />
                      <h3 className="text-lg font-semibold text-foreground">
                        {incident.type}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {incident.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span>
                        <span className="font-medium">Reported:</span>{" "}
                        {new Date(incident.date).toLocaleDateString()}
                      </span>
                      {incident.photos.length > 0 && (
                        <span className="flex items-center gap-1">
                          <span className="font-medium">Photos:</span>
                          <span>{incident.photos.length}</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded capitalize border ${getSeverityBg(incident.severity)}`}
                    >
                      {incident.severity}
                    </span>
                    <span className="text-xs font-medium px-3 py-1 rounded bg-muted border border-border capitalize">
                      {incident.status}
                    </span>
                    <div className="flex gap-2 mt-2">
                     
                      <Button
                      onClick={()=> editIncident(incident.id)}
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:bg-primary/10"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => deleteIncident(incident.id)}
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No incidents found</p>
            </div>
          )}
        </div>
      </div>

      {showIncidentForm && (
        <IncidentForm onClose={() => {setShowIncidentForm(false); setEditingIncident(null)}} onSave={saveIncidentForm} incident={editingIncident} />
      )}
    </div>
  );
};

export default IncidentLog;
