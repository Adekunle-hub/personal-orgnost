"use client";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store-hook";
import { getMe } from "@/store/user-slice";
import { useSelector } from "react-redux";

export default function AuthLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const rehydrated = useSelector(
    (state: any) => state.auth?._persist?.rehydrated,
  );

  useEffect(() => {
    if (!rehydrated) return; // wait for localStorage to load
    if (isAuthenticated) {
      dispatch(getMe());
    }
  }, [rehydrated, isAuthenticated, dispatch]);

  return <>{children}</>;
}
