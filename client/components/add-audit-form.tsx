"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockUsers } from "@/lib/mock-data";
import {
  X,
  ClipboardList,
  Calendar,
  Users,
  ChevronDown,
  FileText,
} from "lucide-react";

interface AuditFormData {
  audit_plan: string;
  schedule_date: string;
  status: "planned" | "in_progress" | "completed";
  assigned_auditors: string[];
  findings: string;
}

interface AddAuditFormProps {
  onClose: () => void;
  onSubmit?: (data: AuditFormData) => void;
}

const AddAuditForm = ({ onClose, onSubmit }: AddAuditFormProps) => {
  const [formData, setFormData] = useState<AuditFormData>({
    audit_plan: "",
    schedule_date: "",
    status: "planned",
    assigned_auditors: [],
    findings: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof AuditFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleAuditor = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      assigned_auditors: prev.assigned_auditors.includes(id)
        ? prev.assigned_auditors.filter((a) => a !== id)
        : [...prev.assigned_auditors, id],
    }));
    setErrors((prev) => ({ ...prev, assigned_auditors: undefined }));
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof AuditFormData, string>> = {};
    if (!formData.audit_plan.trim()) newErrors.audit_plan = "Audit plan name is required";
    if (!formData.schedule_date) newErrors.schedule_date = "Schedule date is required";
    if (formData.assigned_auditors.length === 0)
      newErrors.assigned_auditors = "Assign at least one auditor";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    onSubmit?.(formData);
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(onClose, 1200);
  };

  const fieldClass = (error?: string) =>
    `w-full px-4 py-2.5 rounded-lg border ${
      error
        ? "border-red-400 bg-red-50/30 focus:ring-red-300"
        : "border-border bg-input focus:ring-primary/20"
    } text-foreground text-sm focus:outline-none focus:ring-2 transition-all`;

  const statusOptions = [
    { value: "planned", label: "Planned", color: "text-yellow-600" },
    { value: "in_progress", label: "In Progress", color: "text-primary" },
    { value: "completed", label: "Completed", color: "text-accent" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <Card
        className="relative w-full max-w-lg rounded-2xl border border-border shadow-2xl overflow-hidden"
        style={{ animation: "slideUp 0.25s ease-out" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-muted/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">New Audit</h2>
              <p className="text-xs text-muted-foreground">Schedule and assign an environmental audit</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Audit Plan */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-muted-foreground" />
              Audit Plan
            </label>
            <input
              value={formData.audit_plan}
              onChange={(e) => {
                setFormData({ ...formData, audit_plan: e.target.value });
                setErrors({ ...errors, audit_plan: undefined });
              }}
              placeholder="e.g. Annual Environmental Compliance Audit"
              className={fieldClass(errors.audit_plan)}
            />
            {errors.audit_plan && <p className="text-xs text-red-500">{errors.audit_plan}</p>}
          </div>

          {/* Schedule Date + Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                Schedule Date
              </label>
              <Input
                type="date"
                value={formData.schedule_date}
                onChange={(e) => {
                  setFormData({ ...formData, schedule_date: e.target.value });
                  setErrors({ ...errors, schedule_date: undefined });
                }}
                className={fieldClass(errors.schedule_date)}
              />
              {errors.schedule_date && (
                <p className="text-xs text-red-500">{errors.schedule_date}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Status</label>
              <div className="relative">
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as AuditFormData["status"],
                    })
                  }
                  className={fieldClass() + " appearance-none pr-10 cursor-pointer"}
                >
                  {statusOptions.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Assigned Auditors */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-muted-foreground" />
              Assigned Auditors
            </label>
            <div
              className={`rounded-lg border ${
                errors.assigned_auditors ? "border-red-400" : "border-border"
              } bg-input divide-y divide-border overflow-hidden`}
            >
              {mockUsers.map((user) => {
                const selected = formData.assigned_auditors.includes(user.id);
                return (
                  <label
                    key={user.id}
                    className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors ${
                      selected ? "bg-primary/5" : "hover:bg-muted/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleAuditor(user.id)}
                      className="w-4 h-4 accent-primary rounded"
                    />
                    <span className="text-sm text-foreground">{user.name}</span>
                    {user.role && (
                      <span className="ml-auto text-xs text-muted-foreground">{user.role}</span>
                    )}
                  </label>
                );
              })}
            </div>
            {errors.assigned_auditors && (
              <p className="text-xs text-red-500">{errors.assigned_auditors}</p>
            )}
            {formData.assigned_auditors.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {formData.assigned_auditors.length} auditor
                {formData.assigned_auditors.length > 1 ? "s" : ""} selected
              </p>
            )}
          </div>

          {/* Findings */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">
              Findings <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <textarea
              value={formData.findings}
              onChange={(e) => setFormData({ ...formData, findings: e.target.value })}
              placeholder="Initial notes or expected findings for this audit…"
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border bg-muted/20">
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={isSubmitting}
            className="text-muted-foreground hover:text-foreground"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || submitted}
            className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[130px]"
          >
            {submitted ? (
              <span className="flex items-center gap-2">✓ Created!</span>
            ) : isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Creating…
              </span>
            ) : (
              "Create Audit"
            )}
          </Button>
        </div>
      </Card>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default AddAuditForm;