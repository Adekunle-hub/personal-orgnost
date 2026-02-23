"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockUsers } from "@/lib/mock-data";
import { X, BookOpen, User, Calendar, Award, ChevronDown } from "lucide-react";

interface AddTrainingFormProps {
  onClose: () => void;
  onSubmit?: (data: TrainingFormData) => void;
}

interface TrainingFormData {
  employee_id: string;
  training_name: string;
  certification_date: string;
  expiry_date: string;
  notes?: string;
}

const TRAINING_OPTIONS = [
  "Food Safety & Hygiene",
  "Fire Safety",
  "Manual Handling",
  "First Aid",
  "Health & Safety",
  "Customer Service",
  "Data Protection & GDPR",
  "Conflict Resolution",
  "Allergen Awareness",
  "Safeguarding",
  "Infection Control",
  "Risk Assessment",
];

const AddTrainingForm = ({ onClose, onSubmit }: AddTrainingFormProps) => {
  const [formData, setFormData] = useState<TrainingFormData>({
    employee_id: "",
    training_name: "",
    certification_date: "",
    expiry_date: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Partial<TrainingFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Partial<TrainingFormData> = {};
    if (!formData.employee_id) newErrors.employee_id = "Please select an employee";
    if (!formData.training_name) newErrors.training_name = "Please select a training type";
    if (!formData.certification_date) newErrors.certification_date = "Certification date is required";
    if (!formData.expiry_date) newErrors.expiry_date = "Expiry date is required";
    if (formData.certification_date && formData.expiry_date) {
      if (new Date(formData.expiry_date) <= new Date(formData.certification_date)) {
        newErrors.expiry_date = "Expiry date must be after certification date";
      }
    }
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
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">Add Training Record</h2>
              <p className="text-xs text-muted-foreground">Log a new certification or training</p>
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
        <div className="px-6 py-5 space-y-5">
          {/* Employee */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-muted-foreground" />
              Employee
            </label>
            <div className="relative">
              <select
                value={formData.employee_id}
                onChange={(e) => {
                  setFormData({ ...formData, employee_id: e.target.value });
                  setErrors({ ...errors, employee_id: undefined });
                }}
                className={fieldClass(errors.employee_id) + " appearance-none pr-10 cursor-pointer"}
              >
                <option value="">Select employee…</option>
                {mockUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
            {errors.employee_id && (
              <p className="text-xs text-red-500">{errors.employee_id}</p>
            )}
          </div>

          {/* Training Type */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Award className="w-3.5 h-3.5 text-muted-foreground" />
              Training Type
            </label>
            <div className="relative">
              <select
                value={formData.training_name}
                onChange={(e) => {
                  setFormData({ ...formData, training_name: e.target.value });
                  setErrors({ ...errors, training_name: undefined });
                }}
                className={fieldClass(errors.training_name) + " appearance-none pr-10 cursor-pointer"}
              >
                <option value="">Select training…</option>
                {TRAINING_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
            {errors.training_name && (
              <p className="text-xs text-red-500">{errors.training_name}</p>
            )}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                Certified On
              </label>
              <Input
                type="date"
                value={formData.certification_date}
                onChange={(e) => {
                  setFormData({ ...formData, certification_date: e.target.value });
                  setErrors({ ...errors, certification_date: undefined });
                }}
                className={fieldClass(errors.certification_date)}
              />
              {errors.certification_date && (
                <p className="text-xs text-red-500">{errors.certification_date}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                Expires On
              </label>
              <Input
                type="date"
                value={formData.expiry_date}
                onChange={(e) => {
                  setFormData({ ...formData, expiry_date: e.target.value });
                  setErrors({ ...errors, expiry_date: undefined });
                }}
                className={fieldClass(errors.expiry_date)}
              />
              {errors.expiry_date && (
                <p className="text-xs text-red-500">{errors.expiry_date}</p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">
              Notes <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any additional details about this training…"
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
            className="text-muted-foreground hover:text-foreground"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || submitted}
            className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[130px]"
          >
            {submitted ? (
              <span className="flex items-center gap-2">✓ Saved!</span>
            ) : isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Saving…
              </span>
            ) : (
              "Add Training"
            )}
          </Button>
        </div>
      </Card>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
      `}</style>
    </div>
  );
};

export default AddTrainingForm;