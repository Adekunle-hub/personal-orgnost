"use client";

import { useState, useMemo, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  mockUserMessages,
  mockCommunications,
  mockUsers,
} from "@/lib/mock-data";
import {
  MessageSquare,
  Search,
  ChevronRight,
  Archive,
  Trash2,
} from "lucide-react";
import CommunicationDetail from "./CommunicationDetail";

interface CommunicationsInboxProps {
  refreshTrigger: number;
}

const CommunicationsInbox = ({ refreshTrigger }: CommunicationsInboxProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [messages, setMessages] = useState(mockUserMessages);

  // Mock current user - in real app, get from auth
  const currentUserId = "2";

  // Get user's messages
  const userMessages = useMemo(
    () =>
      messages
        .filter((msg) => msg.userId === currentUserId)
        .map((msg) => ({
          ...msg,
          communication: mockCommunications.find(
            (c) => c.id === msg.communicationId
          ),
          sender: mockUsers.find(
            (u) =>
              u.id ===
              mockCommunications.find((c) => c.id === msg.communicationId)?.from
          ),
        }))
        .filter((msg) => msg.communication && msg.sender),
    [messages]
  );

  // Filter based on search
  const filteredMessages = useMemo(
    () =>
      userMessages.filter(
        (msg) =>
          msg.communication?.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          msg.communication?.content
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      ),
    [userMessages, searchTerm]
  );

  // Refresh when trigger changes
  useEffect(() => {
    setMessages([...mockUserMessages]);
  }, [refreshTrigger]);

  const unreadCount = userMessages.filter((msg) => !msg.isRead).length;

  const toggleRead = (messageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, isRead: !msg.isRead } : msg
      )
    );
  };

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

  if (selectedMessage) {
    const selectedMsg = userMessages.find((msg) => msg.id === selectedMessage);
    if (selectedMsg) {
      return (
        <CommunicationDetail
          message={selectedMsg}
          onBack={() => setSelectedMessage(null)}
          onMarkRead={(messageId) => toggleRead(messageId)}
        />
      );
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              Your Communications
            </h2>
            {unreadCount > 0 && (
              <p className="text-sm text-muted-foreground mt-1">
                You have {unreadCount} unread message{unreadCount !== 1 ? "s" : ""}
              </p>
            )}
          </div>
          <div className="bg-primary/10 border border-primary/30 rounded-full w-12 h-12 flex items-center justify-center">
            <span className="text-primary font-semibold text-lg">
              {userMessages.length}
            </span>
          </div>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-input"
          />
        </div>

        <div className="space-y-3">
          {filteredMessages.length > 0 ? (
            filteredMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                  msg.isRead
                    ? "bg-muted/30 border-input"
                    : "bg-primary/5 border-primary/20"
                }`}
              >
                <div
                  onClick={() => setSelectedMessage(msg.id)}
                  className="flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      {!msg.isRead && (
                        <div className="w-2 h-2 bg-primary rounded-full mt-1 flex-shrink-0" />
                      )}
                      <h3
                        className={`font-semibold truncate ${
                          msg.isRead
                            ? "text-muted-foreground"
                            : "text-foreground"
                        }`}
                      >
                        {msg.communication?.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {msg.communication?.content}
                    </p>
                    <div className="flex items-center gap-3 flex-wrap text-xs text-muted-foreground">
                      <span>From: {msg.sender?.name}</span>
                      <span>
                        {msg.communication?.createdAt
                          ? new Date(
                              msg.communication.createdAt
                            ).toLocaleDateString()
                          : ""}
                      </span>
                      {msg.communication?.priority && (
                        <span
                          className={`px-2 py-1 rounded border capitalize ${getPriorityColor(
                            msg.communication.priority
                          )}`}
                        >
                          {msg.communication.priority}
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">
                {userMessages.length === 0
                  ? "No messages yet"
                  : "No messages match your search"}
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default CommunicationsInbox;
