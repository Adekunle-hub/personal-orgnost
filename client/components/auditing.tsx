"use client";

import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockAudits, mockUsers } from "@/lib/mock-data";
import {
  Plus,
  ClipboardList,
  Calendar,
  Edit2,
  Trash2,
  Search,
} from "lucide-react";
import AddAuditForm from "./add-audit-form";

const Auditing = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [showAuditForm, setShowAuditForm] = useState(false);

  const filteredAudits = mockAudits.filter((audit) => {
    const matchesSearch = audit.audit_plan
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      selectedStatus === "" || audit.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planned":
        return "bg-yellow-500/10 border-yellow-500/30 text-yellow-600";
      case "in_progress":
        return "bg-primary/10 border-primary/30 text-primary";
      case "completed":
        return "bg-accent/10 border-accent/30 text-accent";
    }
  };

  const stats = {
    total: mockAudits.length,
    planned: mockAudits.filter((a) => a.status === "planned").length,
    inProgress: mockAudits.filter((a) => a.status === "in_progress").length,
    completed: mockAudits.filter((a) => a.status === "completed").length,
  };

  return (
    <main className="min-h-screen">
      <Header title="Audits" subtitle="Track and manage environmental audits" />

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Audits",
              value: stats.total,
              color: "text-foreground",
            },
            {
              label: "Planned",
              value: stats.planned,
              color: "text-yellow-600",
            },
            {
              label: "In Progress",
              value: stats.inProgress,
              color: "text-primary",
            },
            {
              label: "Completed",
              value: stats.completed,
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
              placeholder="Search audits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="">All Status</option>
              <option value="planned">Planned</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <Button onClick={()=>setShowAuditForm(prev=>!prev)} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <Plus className="w-4 h-4" />
              New Audit
            </Button>

          </div>
        </div>
        {
showAuditForm && (<AddAuditForm onClose={() => setShowAuditForm(false)} />)
        }

        <div className="space-y-4">
          {filteredAudits.length > 0 ? (
            filteredAudits.map((audit) => {
              const auditors = audit.assigned_auditors
                .map((id) => mockUsers.find((u) => u.id === id)?.name)
                .filter(Boolean);
              return (
                <Card
                  key={audit.id}
                  className="p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <ClipboardList className="w-5 h-5 text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">
                          {audit.audit_plan}
                        </h3>
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <p className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Scheduled:{" "}
                          {new Date(audit.schedule_date).toLocaleDateString()}
                        </p>
                        {auditors.length > 0 && (
                          <p>
                            <span className="font-medium">Auditors:</span>{" "}
                            {auditors.join(", ")}
                          </p>
                        )}
                        {audit.findings && (
                          <p>
                            <span className="font-medium">Findings:</span>{" "}
                            {audit.findings}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded capitalize border ${getStatusColor(
                          audit.status,
                        )}`}
                      >
                        {audit.status.replace("_", " ")}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary hover:bg-primary/10"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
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
              );
            })
          ) : (
            <div className="text-center py-12">
              <ClipboardList className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No audits found</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Auditing;
