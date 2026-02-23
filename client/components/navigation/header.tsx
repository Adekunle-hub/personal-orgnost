"use client";

import { Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import DisplayNotifications from "../display-notifications";
import DisplayProfile from "../display-profile";
import { useAppSelector } from "@/lib/store-hook";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { user } = useAppSelector((state) => state.auth);
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (
        !target.closest(".display-notifications") &&
        !target.closest(".display-profile") &&
        !target.closest(".header-button")
      ) {
        setOpen(false);
        setProfileOpen(false);
      }
    };

    if (open || profileOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [open, profileOpen]);

  const handleOpenNotifications = () => {
    setOpen((prev) => !prev);
    setProfileOpen(false); // Close profile when opening notifications
  };

  const handleOpenProfile = () => {
    setProfileOpen((prev) => !prev);
    setOpen(false); // Close notifications when opening profile
  };

  return (
    <header className="bg-card border-b border-border">
      <div className="flex items-center justify-between px-8 py-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-4">
          <div className="relative flex flex-col items-center group">
            <Button
              variant="ghost"
              size="icon"
              className="relative header-button"
              onClick={handleOpenNotifications}
            >
              <span className="bg-primary  w-8 h-8 flex items-center justify-center rounded-[50%] p-2">
                <Bell className="w-5 h-5" color="white" fill="white" />
              </span>

              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
            </Button>

            <div
              className="
      absolute -top-10 -right-14
     shadow-lg rounded-lg px-3 py-2
      text-sm text-black
      opacity-0 translate-y-2
      group-hover:opacity-100 group-hover:translate-y-0
      transition-all duration-300 ease-in-out
      pointer-events-none group-hover:pointer-events-auto
      z-20  bg-primary
    "
            >
              <span className=" text-xs block text-white bg-primary">
                Notifications
              </span>

              <div className="absolute -bottom-1 left-4 w-3 h-3 bg-primary rotate-45 shadow-md"></div>
            </div>
          </div>

          {open && <DisplayNotifications open={open} setOpen={setOpen} />}
          <div className="relative">
            <div className="flex flex-col group">
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-3 py-1.5 rounded-md z-10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Profile
                <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-primary"></span>
              </span>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleOpenProfile}
                className="header-button"
              >
                <span className="bg-primary  w-8 h-8 flex items-center justify-center rounded-[50%] p-2">
                  <h1 className=" font-bold text-lg text-white">I</h1>
                </span>
              </Button>
            </div>

            {/* DisplayProfile now positioned relative to this wrapper */}
            {profileOpen && (
              <div className="absolute -top-2 right-0 mt-2">
                <DisplayProfile open={profileOpen} setOpen={setProfileOpen} />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
