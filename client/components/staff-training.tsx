"use client";

import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockTraining, mockUsers } from "@/lib/mock-data";
import {
  Plus,
  BookOpen,
  AlertCircle,
  CheckCircle,
  Edit2,
  Trash2,
  Search,
} from "lucide-react";
import AddTrainingForm from "./add-training";
import { Table,TableBody,TableCaption,TableCell,TableFooter,TableHead,TableHeader,TableRow } from "./ui/table";



const StaffTraining = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [showTrainingForm, setShowTrainingForm] = useState(false);  

  const deleteTraining = (id: string) => {
    // Implement delete functionality here
    console.log("Delete training with ID:", id);
  }

  const editTraining = (id: string) => {
    // Implement edit functionality here
    console.log("Edit training with ID:", id);
  }

  const today = new Date();
  const trainingWithStatus = mockTraining.map((t) => {
    const expiryDate = new Date(t.expiry_date);
    const daysUntilExpiry = Math.ceil(
      (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );

    let status: "expired" | "expiring_soon" | "valid" = "valid";
    if (daysUntilExpiry < 0) status = "expired";
    else if (daysUntilExpiry < 30) status = "expiring_soon";

    return { ...t, daysUntilExpiry, status };
  });

  const filteredTraining = trainingWithStatus.filter((t) => {
    const employee = mockUsers.find((u) => u.id === t.employee_id);
    const matchesSearch =
      t.training_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "" || t.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "expired":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case "expiring_soon":
        return <AlertCircle className="w-4 h-4 text-orange-500" />;
      case "valid":
        return <CheckCircle className="w-4 h-4 text-accent" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "expired":
        return "bg-red-500/10 border-red-500/30 text-red-600";
      case "expiring_soon":
        return "bg-orange-500/10 border-orange-500/30 text-orange-600";
      case "valid":
        return "bg-accent/10 border-accent/30 text-accent";
    }
  };

  const stats = {
    total: mockTraining.length,
    valid: trainingWithStatus.filter((t) => t.status === "valid").length,
    expiring: trainingWithStatus.filter((t) => t.status === "expiring_soon")
      .length,
    expired: trainingWithStatus.filter((t) => t.status === "expired").length,
  };
  return (
    <div className="min-h-screen">
      <Header
        title="Training"
        subtitle="Manage staff certifications and training records"
      />

      <div className="p-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Records",
              value: stats.total,
              color: "text-foreground",
            },
            { label: "Valid", value: stats.valid, color: "text-accent" },
            {
              label: "Expiring Soon",
              value: stats.expiring,
              color: "text-orange-600",
            },
            { label: "Expired", value: stats.expired, color: "text-red-600" },
          ].map(({ label, value, color }) => (
            <Card key={label} className="p-4">
              <p className="text-sm font-medium text-muted-foreground">
                {label}
              </p>
              <p className={`text-2xl font-bold mt-2 ${color}`}>{value}</p>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search training or employee..."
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
              <option value="valid">Valid</option>
              <option value="expiring_soon">Expiring Soon</option>
              <option value="expired">Expired</option>
            </select>
            <Button onClick={()=> setShowTrainingForm(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <Plus className="w-4 h-4" />
              Add Training
            </Button>
            {
              showTrainingForm && (<AddTrainingForm onClose={() => setShowTrainingForm(false)} />)
            }
          </div>
        </div>

        {/* Training Records */}
        <div className="overflow-x-auto">
          <Card className="rounded-lg border border-border">
            <Table className="w-full">
              <TableHeader>
                <TableRow className="border-b border-border bg-muted/50">
                  <TableHead className="text-left p-4 font-semibold text-foreground">
                    Employee
                  </TableHead>
                  <TableHead className="text-left p-4 font-semibold text-foreground">
                    Training
                  </TableHead>
                  <TableHead className="text-left p-4 font-semibold text-foreground">
                    Certified
                  </TableHead>
                  <TableHead className="text-left p-4 font-semibold text-foreground">
                    Expires
                  </TableHead>
                  <TableHead   className="text-left p-4 font-semibold text-foreground">
                    Status
                  </TableHead>
                  <TableHead   className="text-right p-4 font-semibold text-foreground">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTraining.length > 0 ? (
                  filteredTraining.map((record) => {
                    const employee = mockUsers.find(
                      (u) => u.id === record.employee_id,
                    );
                    return (
                      <TableRow
                        key={record.id}
                        className="border-b border-border hover:bg-muted/30 transition-colors"
                      >
                        <TableCell className="p-4 font-medium text-foreground">
                          {employee?.name}
                        </TableCell>
                        <TableCell className="p-4 text-foreground">
                          {record.training_name}
                        </TableCell>
                        <TableCell className="p-4 text-sm text-muted-foreground">
                          {new Date(
                            record.certification_date,
                          ).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="p-4 text-sm text-muted-foreground">
                          {new Date(record.expiry_date).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="p-4">
                          <div
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border ${getStatusColor(
                              record.status,
                            )}`}
                          >
                            {getStatusIcon(record.status)}
                            <span className="text-xs font-medium capitalize">
                              {record.status.replace("_", " ")}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="p-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-primary hover:bg-primary/10"
                              onClick={()=> editTraining(record.id)}
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:bg-destructive/10"
                              onClick={()=> deleteTraining(record.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="p-12 text-center text-muted-foreground"
                    >
                      No training records found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StaffTraining;
