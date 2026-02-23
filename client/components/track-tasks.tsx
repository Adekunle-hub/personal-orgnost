"use client";

import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockTasks } from "@/lib/mock-data";
import {
  Plus,
  CheckCircle2,
  Circle,
  Clock,
  Edit2,
  Trash2,
  Search,
} from "lucide-react";
import AddTask from "./add-task";
import { Task } from "@/lib/types";

const TrackTasks = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedFrequency, setSelectedFrequency] = useState<string>("");
  const [tasks, setTasks] = useState(mockTasks);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isEditingTask, setIsEditingTask] = useState<Task | null>(null);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      selectedStatus === "" || task.status === selectedStatus;
    const matchesFrequency =
      selectedFrequency === "" || task.frequency === selectedFrequency;
    return matchesSearch && matchesStatus && matchesFrequency;
  });


  const handleSaveTask = (taskData: any) => {
    if (isEditingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === isEditingTask.id ? { ...task, ...taskData } : task,
        ),
      );
    } else {
      setTasks((prev) => [...prev, { id: Date.now().toString(), ...taskData }]);
    }

    setShowAddForm(false);
    setIsEditingTask(null);
  };

  const deleteTask = (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    }
  };

  const editTask = (id: string) => {
    const taskToEdit = tasks.find((task) => task.id === id);
    if (taskToEdit) {
      setIsEditingTask(taskToEdit);
      setShowAddForm(true);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-accent" />;
      case "in_progress":
        return <Clock className="w-5 h-5 text-primary" />;
      default:
        return <Circle className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-accent/10 border-accent/30 text-accent";
      case "in_progress":
        return "bg-primary/10 border-primary/30 text-primary";
      default:
        return "bg-muted/50 border-muted text-muted-foreground";
    }
  };

  const taskStats = {
    total: mockTasks.length,
    completed: mockTasks.filter((t) => t.status === "completed").length,
    inProgress: mockTasks.filter((t) => t.status === "in_progress").length,
    pending: mockTasks.filter((t) => t.status === "pending").length,
  };
  return (
    <div className="min-h-screen">
      <Header
        title="Tasks"
        subtitle="Track and manage your environmental management tasks"
      />

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Tasks",
              value: taskStats.total,
              color: "text-foreground",
            },
            {
              label: "Completed",
              value: taskStats.completed,
              color: "text-accent",
            },
            {
              label: "In Progress",
              value: taskStats.inProgress,
              color: "text-primary",
            },
            {
              label: "Pending",
              value: taskStats.pending,
              color: "text-muted-foreground",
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

        {/* Filters and Add Button */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={selectedFrequency}
              onChange={(e) => setSelectedFrequency(e.target.value)}
              className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="">All Frequencies</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="annually">Annually</option>
            </select>
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Task
            </Button>
          </div>
        </div>

        {showAddForm && (
          <div>
            {" "}
            <AddTask
              onClose={() => setShowAddForm(false)}
              onSave={handleSaveTask}
              initialData={isEditingTask}
            />{" "}
          </div>
        )}

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => {
              const daysUntilDue = Math.ceil(
                (new Date(task.due_date).getTime() - new Date().getTime()) /
                  (1000 * 60 * 60 * 24),
              );
              return (
                <Card
                  key={task.id}
                  className="p-6 hover:shadow-md transition-shadow border border-border"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(task.status)}
                        <h3 className="text-lg font-semibold text-foreground">
                          {task.title}
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <span className="font-medium">Frequency:</span>
                          <span className="capitalize">{task.frequency}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="font-medium">Due:</span>
                          {daysUntilDue > 0 ? (
                            <span>{daysUntilDue} days left</span>
                          ) : (
                            <span className="text-destructive font-medium">
                              Overdue
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-sm font-medium ${getStatusColor(
                          task.status,
                        )}`}
                      >
                        {task.status.replace("_", " ")}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary hover:bg-primary/10"
                          onClick={()=>editTask(task.id)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={()=>deleteTask(task.id)}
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
              <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No tasks found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackTasks;
