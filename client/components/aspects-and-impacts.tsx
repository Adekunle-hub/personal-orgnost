"use client";

import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AspectImpact, mockAspectImpacts } from "@/lib/mock-data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Search,
} from "lucide-react";
import AddAspectsAndImpact from "./add-aspects-and-impacts";

const AspectsAndImpact = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRisk, setSelectedRisk] = useState<string>("");

  const [aspects, setAspects] = useState(mockAspectImpacts);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAspect, setEditingAspect] = useState<AspectImpact | null>(null);

  const handleSaveAspect = (newAspect: any) => {
    if (editingAspect) {
      setAspects((prev) =>
        prev.map((aspect) =>
          aspect.id === editingAspect.id ? { ...aspect, ...newAspect } : aspect,
        ),
      );
      setEditingAspect(null);
    } else {
      setAspects((prev) => [
        ...prev,
        { id: Date.now().toString(), ...newAspect },
      ]);
    }

    setShowAddForm(false);
    setEditingAspect(null);
  };

  const filteredAspects = aspects.filter((aspect) => {
    const matchesSearch =
      aspect.activity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aspect.environmental_impact
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesRisk =
      selectedRisk === "" || aspect.risk_level === selectedRisk;
    return matchesSearch && matchesRisk;
  });

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "high":
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case "medium":
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case "low":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
  };

  const deleteAspect = (id: number) => {
    if (confirm("Are you sure you want to delete this aspect?")) {
      setAspects((prev) =>
        prev.filter((aspect) => aspect.id !== id.toString()),
      );
    }
  };

  const editAspect = (id: number | string) => {
    const aspectToEdit = aspects.find((aspect) => aspect.id == id);
    if (aspectToEdit) {
      setEditingAspect(aspectToEdit);
      setShowAddForm(true);
    }
  };
  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-500/10 border-red-500/30 text-red-600";
      case "medium":
        return "bg-orange-500/10 border-orange-500/30 text-orange-600";
      case "low":
        return "bg-green-500/10 border-green-500/30 text-green-600";
    }
  };
  return (
    <div>
      <div className="min-h-screen">
        <Header
          title="Aspects & Impacts"
          subtitle="Environmental aspects and their impact assessment"
        />

        <div className="p-8">
          {/* Header with Add Button */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search activities or impacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={selectedRisk}
                onChange={(e) => setSelectedRisk(e.target.value)}
                className="px-4 cursor-pointer py-2 border border-input text-sm rounded-md bg-background text-foreground"
              >
                <option value="">All Risk Levels</option>
                <option value="high">High Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="low">Low Risk</option>
              </select>
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              >
                <Plus className="w-4 h-4" />
                Add New
              </Button>
            </div>
          </div>
          {showAddForm && (
            <AddAspectsAndImpact
              onClose={() => setShowAddForm(false)}
              onSave={handleSaveAspect}
              initialData={editingAspect}
            />
          )}

          {/* Table View */}
          <div className="overflow-x-auto">
            <Card className="rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="text-left font-semibold text-foreground">
                      Activity
                    </TableHead>
                    <TableHead className="text-left font-semibold text-foreground">
                      Environmental Impact
                    </TableHead>
                    <TableHead className="text-left font-semibold text-foreground">
                      Risk Level
                    </TableHead>
                    <TableHead className="text-left font-semibold text-foreground">
                      Control Measures
                    </TableHead>
                    <TableHead className="text-right font-semibold text-foreground">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAspects.length > 0 ? (
                    filteredAspects.map((aspect) => (
                      <TableRow
                        key={aspect.id}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <TableCell className="font-medium text-foreground">
                          {aspect.activity}
                        </TableCell>
                        <TableCell className="text-foreground">
                          {aspect.environmental_impact}
                        </TableCell>
                        <TableCell>
                          <div
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border ${getRiskColor(
                              aspect.risk_level,
                            )}`}
                          >
                            {getRiskIcon(aspect.risk_level)}
                            <span className="text-sm font-medium capitalize">
                              {aspect.risk_level}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-xs">
                          {aspect.control_measures}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              onClick={() => editAspect(parseInt(aspect.id))}
                              size="sm"
                              className="text-primary hover:bg-primary/10"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteAspect(parseInt(aspect.id))}
                              className="text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="h-24 text-center text-muted-foreground"
                      >
                        No aspects & impacts found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                label: "High Risk Items",
                value: mockAspectImpacts.filter((a) => a.risk_level === "high")
                  .length,
                color: "text-red-500",
                bgColor: "bg-red-500/10",
              },
              {
                label: "Medium Risk Items",
                value: mockAspectImpacts.filter(
                  (a) => a.risk_level === "medium",
                ).length,
                color: "text-orange-500",
                bgColor: "bg-orange-500/10",
              },
              {
                label: "Low Risk Items",
                value: mockAspectImpacts.filter((a) => a.risk_level === "low")
                  .length,
                color: "text-green-500",
                bgColor: "bg-green-500/10",
              },
            ].map(({ label, value, color, bgColor }) => (
              <Card key={label} className={`p-6 ${bgColor}`}>
                <p className="text-sm font-medium text-muted-foreground">
                  {label}
                </p>
                <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AspectsAndImpact;
