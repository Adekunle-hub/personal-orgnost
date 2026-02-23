"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { mockUsers, mockCommunications, mockUserMessages, StaffLevel } from "@/lib/mock-data";
import { Send, AlertCircle } from "lucide-react";

interface CommunicationsComposeProps {
  onMessageSent: () => void;
}

const CommunicationsCompose = ({ onMessageSent }: CommunicationsComposeProps) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const staffLevels: StaffLevel[] = ["Junior", "Senior", "Manager", "Director"];
  const roles = ["staff", "auditor", "admin", "user"];

  const toggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const toggleLevel = (level: string) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content || selectedRoles.length === 0 || selectedLevels.length === 0) {
      alert("Please fill in all fields and select at least one role and level");
      return;
    }

    // Find recipients based on selected roles and levels
    const recipientIds = mockUsers
      .filter(
        (user) =>
          selectedRoles.includes(user.role) &&
          (user.staffLevel && selectedLevels.includes(user.staffLevel))
      )
      .map((user) => user.id);

    // Create new communication
    const newCommunication = {
      id: `comm-${Date.now()}`,
      from: "1", // Admin user
      title,
      content,
      targetRoles: selectedRoles as any,
      targetLevels: selectedLevels as StaffLevel[],
      createdAt: new Date(),
      priority: priority as "low" | "medium" | "high",
      recipientIds,
    };

    // Add to mock communications
    mockCommunications.push(newCommunication);

    // Create user messages for each recipient
    recipientIds.forEach((userId) => {
      const userMessage = {
        id: `um-${Date.now()}-${userId}`,
        communicationId: newCommunication.id,
        userId,
        isRead: false,
        receivedAt: new Date(),
      };
      mockUserMessages.push(userMessage);
    });

    // Reset form
    setTitle("");
    setContent("");
    setPriority("medium");
    setSelectedRoles([]);
    setSelectedLevels([]);
    setSubmitted(true);

    // Show success message
    setTimeout(() => {
      setSubmitted(false);
      onMessageSent();
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-6 text-foreground">
          Send Communication to Staff
        </h2>

        {submitted && (
          <div className="mb-6 p-4 bg-accent/10 border border-accent/30 rounded-lg text-accent">
            <p className="font-medium">✓ Communication sent successfully!</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Message Title
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter communication title..."
              className="bg-input"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Message Content
            </label>
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your message here..."
              rows={6}
              className="bg-input resize-none"
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Priority Level
            </label>
            <div className="flex gap-4">
              {["low", "medium", "high"].map((p) => (
                <label key={p} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="priority"
                    value={p}
                    checked={priority === p}
                    onChange={(e) =>
                      setPriority(e.target.value as "low" | "medium" | "high")
                    }
                    className="w-4 h-4"
                  />
                  <span className="text-sm capitalize">{p}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Target Roles */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Target Roles
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {roles.map((role) => (
                <label
                  key={role}
                  className="flex items-center gap-2 cursor-pointer p-2 rounded border border-input hover:bg-input/50"
                >
                  <input
                    type="checkbox"
                    checked={selectedRoles.includes(role)}
                    onChange={() => toggleRole(role)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm capitalize">{role}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Target Levels */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Target Staff Levels
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {staffLevels.map((level) => (
                <label
                  key={level}
                  className="flex items-center gap-2 cursor-pointer p-2 rounded border border-input hover:bg-input/50"
                >
                  <input
                    type="checkbox"
                    checked={selectedLevels.includes(level)}
                    onChange={() => toggleLevel(level)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">{level}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              {selectedRoles.length > 0 && selectedLevels.length > 0
                ? `This message will be sent to ${mockUsers.filter(
                    (u) =>
                      selectedRoles.includes(u.role) &&
                      (u.staffLevel && selectedLevels.includes(u.staffLevel))
                  ).length} recipient(s)`
                : "Select roles and levels to see recipient count"}
            </p>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
          >
            <Send className="w-4 h-4" />
            Send Communication
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default CommunicationsCompose;
