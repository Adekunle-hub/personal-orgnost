"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, CheckCircle2, Circle } from "lucide-react";

interface MessageData {
  id: string;
  communicationId: string;
  userId: string;
  isRead: boolean;
  receivedAt: Date;
  communication?: {
    id: string;
    from: string;
    title: string;
    content: string;
    targetRoles: string[];
    targetLevels: string[];
    createdAt: Date;
    priority: "low" | "medium" | "high";
    recipientIds: string[];
  };
  sender?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

interface CommunicationDetailProps {
  message: MessageData;
  onBack: () => void;
  onMarkRead: (messageId: string) => void;
}

const CommunicationDetail = ({
  message,
  onBack,
  onMarkRead,
}: CommunicationDetailProps) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 border-red-500/30 text-red-600";
      case "medium":
        return "bg-yellow-500/10 border-yellow-500/30 text-yellow-600";
      case "low":
        return "bg-green-500/10 border-green-500/30 text-green-600";
      default:
        return "bg-primary/10 border-primary/30 text-primary";
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Button
        variant="ghost"
        onClick={onBack}
        className="text-primary hover:bg-primary/10 gap-2 mb-4"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Inbox
      </Button>

      <Card className="p-6">
        <div className="mb-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {message.communication?.title}
              </h1>
              <div className="flex items-center gap-3 flex-wrap text-sm text-muted-foreground">
                <span>From: {message.sender?.name}</span>
                <span>({message.sender?.email})</span>
                <span className="text-xs">
                  {message.communication?.createdAt
                    ? new Date(
                        message.communication.createdAt
                      ).toLocaleString()
                    : ""}
                </span>
              </div>
            </div>
            <button
              onClick={() => onMarkRead(message.id)}
              className="flex-shrink-0 p-2 hover:bg-muted rounded-lg transition-colors"
              title={message.isRead ? "Mark as unread" : "Mark as read"}
            >
              {message.isRead ? (
                <CheckCircle2 className="w-6 h-6 text-accent" />
              ) : (
                <Circle className="w-6 h-6 text-muted-foreground" />
              )}
            </button>
          </div>

          <div className="flex gap-3 flex-wrap">
            <span
              className={`px-3 py-1 rounded border text-xs font-medium capitalize ${getPriorityColor(
                message.communication?.priority || "medium"
              )}`}
            >
              {message.communication?.priority || "medium"} Priority
            </span>
            {message.communication?.targetRoles && (
              <span className="px-3 py-1 bg-primary/10 border border-primary/30 rounded text-xs text-primary font-medium">
                Roles:{" "}
                {message.communication.targetRoles.map((r) => r.charAt(0).toUpperCase() + r.slice(1)).join(", ")}
              </span>
            )}
            {message.communication?.targetLevels && (
              <span className="px-3 py-1 bg-muted/50 border border-input rounded text-xs font-medium">
                Levels:{" "}
                {message.communication.targetLevels.join(", ")}
              </span>
            )}
          </div>
        </div>

        <div className="border-t border-input pt-6">
          <div className="prose prose-invert max-w-none">
            <p className="text-foreground whitespace-pre-wrap leading-relaxed">
              {message.communication?.content}
            </p>
          </div>
        </div>

        <div className="border-t border-input mt-6 pt-6">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Received:{" "}
              {message.receivedAt
                ? new Date(message.receivedAt).toLocaleString()
                : ""}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => onMarkRead(message.id)}
              >
                {message.isRead ? "Mark as Unread" : "Mark as Read"}
              </Button>
              <Button variant="ghost" className="text-destructive">
                Delete
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CommunicationDetail;
