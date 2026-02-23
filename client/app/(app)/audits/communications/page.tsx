"use client";

import { useState } from "react";
import { Header } from "@/components/navigation/header";
import { useAppSelector } from "@/lib/store-hook";
import CommunicationsCompose from "@/components/CommunicationsCompose";
import CommunicationsInbox from "@/components/CommunicationsInbox";

const CommunicationsPage = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleMessageSent = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const isAdmin = user?.role === "ADMIN";

  return (
    <main className="min-h-screen">
      <Header
        title="Communications"
        subtitle="Send and receive staff communications"
      />

      <div className="p-8">
        {isAdmin ? (
          <CommunicationsCompose onMessageSent={handleMessageSent} />
        ) : (
          <CommunicationsInbox refreshTrigger={refreshTrigger} />
        )}
      </div>
    </main>
  );
};

export default CommunicationsPage;
