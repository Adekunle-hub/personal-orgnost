"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Sidebar } from "@/components/navigation/sidebar";
import { useAppSelector } from "@/lib/store-hook";
import { useSelector } from "react-redux";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, status } = useAppSelector((state) => state.auth);
  const rehydrated = useSelector(
    (state: any) => state.auth?._persist?.rehydrated,
  );
  const router = useRouter();

  useEffect(() => {
    console.log("Is Authenticated", isAuthenticated);
    if (!rehydrated) return;
    if (status === "loading") return;
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, status, rehydrated, router]);

  if (!rehydrated || status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-xl font-bold text-foreground">O</span>
          </div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
