"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, Save, AlertCircle } from "lucide-react";
import { AddAspectsAndImpactProps } from "@/lib/types";

const AddAspectsAndImpact = ({
  onClose,
  onSave,
  initialData,
}: AddAspectsAndImpactProps) => {
  const [formData, setFormData] = useState({
    activity: "",
    environmental_impact: "",
    risk_level: "",
    control_measures: "",
  });

  const [errors, setErrors] = useState({
    activity: "",
    environmental_impact: "",
    risk_level: "",
    control_measures: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        activity: initialData.activity || "",
        environmental_impact: initialData.environmental_impact || "",
        risk_level: initialData.risk_level || "",
        control_measures: initialData.control_measures || "",
      });
    }
  }, [initialData]);

  const validateForm = () => {
    const newErrors = {
      activity: "",
      environmental_impact: "",
      risk_level: "",
      control_measures: "",
    };

    let isValid = true;

    if (!formData.activity.trim()) {
      newErrors.activity = "Activity is required";
      isValid = false;
    }

    if (!formData.environmental_impact.trim()) {
      newErrors.environmental_impact = "Environmental impact is required";
      isValid = false;
    }

    if (!formData.risk_level) {
      newErrors.risk_level = "Risk level is required";
      isValid = false;
    }

    if (!formData.control_measures.trim()) {
      newErrors.control_measures = "Control measures are required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSave(formData); 
      onClose();
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
     
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              {initialData ? "Edit" : "Add New"} Aspect & Impact
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {initialData ? "Update" : "Create a new"} environmental aspect and
              impact assessment
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-muted"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
    
          <div className="space-y-2">
            <Label htmlFor="activity" className="text-sm font-medium">
              Activity <span className="text-red-500">*</span>
            </Label>
            <Input
              id="activity"
              placeholder="e.g., Waste disposal, Energy consumption"
              value={formData.activity}
              onChange={(e) => handleChange("activity", e.target.value)}
              className={errors.activity ? "border-red-500" : ""}
            />
            {errors.activity && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.activity}
              </p>
            )}
          </div>

        
          <div className="space-y-2">
            <Label
              htmlFor="environmental_impact"
              className="text-sm font-medium"
            >
              Environmental Impact <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="environmental_impact"
              placeholder="Describe the environmental impact of this activity..."
              value={formData.environmental_impact}
              onChange={(e) =>
                handleChange("environmental_impact", e.target.value)
              }
              rows={3}
              className={errors.environmental_impact ? "border-red-500" : ""}
            />
            {errors.environmental_impact && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.environmental_impact}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="risk_level" className="text-sm font-medium">
              Risk Level <span className="text-red-500">*</span>
            </Label>
            <Select
              value={formData.risk_level}
              onValueChange={(value) => handleChange("risk_level", value)}
            >
              <SelectTrigger
                className={errors.risk_level ? "border-red-500" : ""}
              >
                <SelectValue placeholder="Select risk level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    Low Risk
                  </div>
                </SelectItem>
                <SelectItem value="medium">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-500" />
                    Medium Risk
                  </div>
                </SelectItem>
                <SelectItem value="high">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    High Risk
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.risk_level && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.risk_level}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="control_measures" className="text-sm font-medium">
              Control Measures <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="control_measures"
              placeholder="Describe the control measures to mitigate this impact..."
              value={formData.control_measures}
              onChange={(e) => handleChange("control_measures", e.target.value)}
              rows={4}
              className={errors.control_measures ? "border-red-500" : ""}
            />
            {errors.control_measures && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.control_measures}
              </p>
            )}
          </div>

     
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
            >
              <Save className="w-4 h-4" />
              {initialData ? "Update" : "Save"} Aspect
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AddAspectsAndImpact;
