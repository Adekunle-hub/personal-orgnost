"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/store-hook";
import { useSelector } from "react-redux";

export default function Page() {
  const { isAuthenticated, status } = useAppSelector((state) => state.auth);
  const rehydrated = useSelector(
    (state: any) => state.auth?._persist?.rehydrated,
  );
  const router = useRouter();

  useEffect(() => {
    console.log("Is Authenticated:", isAuthenticated);
    console.log("Rehydrated:", rehydrated);
    console.log("Status:", status);
    if (!rehydrated) return;
    if (status === "loading") return;

    if (isAuthenticated) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  }, [isAuthenticated, status, rehydrated, router]);

  return null;
}
