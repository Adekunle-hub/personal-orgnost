"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangle, Upload, X } from "lucide-react";
import { FormState } from "@/lib/types";
import { Incident } from "@/lib/mock-data";

const SEVERITY_OPTIONS = ["low", "medium", "high", "critical"] as const;
type Severity = (typeof SEVERITY_OPTIONS)[number];

const getSeverityStyles = (severity: Severity) => {
  switch (severity) {
    case "critical":
      return "bg-red-500/10 border-red-500/40 text-red-600";
    case "high":
      return "bg-orange-500/10 border-orange-500/40 text-orange-600";
    case "medium":
      return "bg-yellow-500/10 border-yellow-500/40 text-yellow-600";
    case "low":
      return "bg-green-500/10 border-green-500/40 text-green-600";
  }
};

const DEFAULT_FORM: FormState = {
  type: "",
  description: "",
  severity: "",
  status: "reported",
  date: new Date().toISOString().split("T")[0],
  photos: [],
};

interface IncidentFormProps {
  onClose: () => void;
  onSave: (incident: Incident) => void;
  incident?: Incident | null;
}

const IncidentForm = ({ onClose, onSave, incident }: IncidentFormProps) => {
  const [form, setForm] = useState<FormState>(
    incident
      ? {
          type: incident.type,
          description: incident.description,
          severity: incident.severity,
          status: incident.status,
          date: incident.date,
          photos: [],
        }
      : DEFAULT_FORM,
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  const update = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handlePhotos = (files: FileList | null) => {
    if (!files) return;
    update("photos", [...form.photos, ...Array.from(files)].slice(0, 5));
  };

  const removePhoto = (index: number) =>
    update(
      "photos",
      form.photos.filter((_, i) => i !== index),
    );

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!form.type.trim()) newErrors.type = "Incident type is required.";
    if (!form.description.trim())
      newErrors.description = "Description is required.";
    if (!form.severity) newErrors.severity = "Please select a severity level.";
    if (!form.date) newErrors.date = "Date is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    onSave({
      id: incident ? incident.id : Date.now().toString(),
      type: form.type,
      description: form.description,
      severity: form.severity as Incident["severity"],
      status: form.status as Incident["status"],
      date: form.date,
      photos: incident?.photos ?? [],
      workspace_id: incident?.workspace_id ?? "",
    });
    onClose();
    };

  const handleReset = () => {
    setForm(DEFAULT_FORM);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <Card className="w-full max-w-xl p-6 border border-border space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/30">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">
                Report Incident
              </h2>
              <p className="text-xs text-muted-foreground">
                Fill in the details below to log a new incident
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Incident Type <span className="text-red-500">*</span>
          </label>
          <Input
            value={form.type}
            onChange={(e) => update("type", e.target.value)}
            placeholder="e.g. Chemical Spill, Oil Leak, Air Pollution..."
            className="bg-input"
          />
          {errors.type && <p className="text-xs text-red-500">{errors.type}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Describe what happened and any immediate effects..."
            rows={4}
            className="w-full px-3 py-2 rounded-md border border-input bg-input text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground"
          />
          {errors.description && (
            <p className="text-xs text-red-500">{errors.description}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Severity <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-4 gap-2">
            {SEVERITY_OPTIONS.map((level) => (
              <button
                key={level}
                onClick={() => update("severity", level)}
                className={`py-2 rounded-md text-xs font-semibold border capitalize transition-all
                  ${
                    form.severity === level
                      ? getSeverityStyles(level)
                      : "bg-muted border-border text-muted-foreground hover:border-border/80"
                  }`}
              >
                {level}
              </button>
            ))}
          </div>
          {errors.severity && (
            <p className="text-xs text-red-500">{errors.severity}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                update("status", e.target.value as FormState["status"])
              }
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm"
            >
              <option value="reported">Reported</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">
              Date <span className="text-red-500">*</span>
            </label>
            <Input
              type="date"
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              className="bg-input"
            />
            {errors.date && (
              <p className="text-xs text-red-500">{errors.date}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Photos{" "}
            <span className="text-muted-foreground text-xs font-normal">
              (up to 5)
            </span>
          </label>
          <div className="relative border-2 border-dashed border-border hover:border-primary/50 rounded-lg p-5 text-center transition-all cursor-pointer hover:bg-muted/20">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handlePhotos(e.target.files)}
              disabled={form.photos.length >= 5}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
            <p className="text-sm text-muted-foreground">
              Click or drag to upload &mdash; {form.photos.length}/5
            </p>
          </div>

          {form.photos.length > 0 && (
            <div className="grid grid-cols-5 gap-2 mt-2">
              {form.photos.map((file, i) => (
                <div
                  key={i}
                  className="relative group aspect-square rounded-md overflow-hidden border border-border bg-muted"
                >
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Photo ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removePhoto(i)}
                    className="absolute top-0.5 right-0.5 p-0.5 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-2 border-t border-border">
          <Button
            variant="ghost"
            onClick={handleReset}
            className="text-muted-foreground hover:text-foreground"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Submit Report
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default IncidentForm;
