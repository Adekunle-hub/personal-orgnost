"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  FileText,
  Leaf,
  CheckSquare,
  AlertCircle,
  BookOpen,
  ClipboardList,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { images } from "@/assets/images";
import { useAppDispatch, useAppSelector } from "@/lib/store-hook";
import { useRouter } from "next/navigation";
import { logout } from "@/store/user-slice";
import { mockUserMessages } from "@/lib/mock-data";

export function Sidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);

  // Calculate unread message count for non-admin users
  const unreadCount = useMemo(() => {
    if (user?.role === "ADMIN") return 0;
    return mockUserMessages.filter(
      (msg) => msg.userId === user?.id && !msg.isRead
    ).length;
  }, [user?.id, user?.role]);

  const handleLogout = async () => {
    await dispatch(logout());
    router.push("/login");
  };

  const navigation = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/documents", label: "Documents", icon: FileText },
    { href: "/aspects-impacts", label: "Aspects & Impacts", icon: Leaf },
    { href: "/tasks", label: "Tasks", icon: CheckSquare },
    { href: "/incidents", label: "Incidents", icon: AlertCircle },
    { href: "/training", label: "Training", icon: BookOpen },
    { href: "/audits", label: "Audits", icon: ClipboardList },
    { href: "/audits/communications", label: "Communications", icon: MessageSquare },
  ];

  const adminNavigation = [
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  const items =
    user?.role === "ADMIN" ? [...navigation, ...adminNavigation] : navigation;

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col min-h-screen border-r border-sidebar-border">
      <div className="border-b border-sidebar-border flex items-center justify-center flex-col">
        <div className="flex items-center  ">
          <Image
            src={images.icon}
            alt="Orbgnost Logo"
            width={110}
            height={160}
            className=" object-cover w-16 h-24"
            priority
          />
          <h1 className="text-2xl font-bold text-primary">Orbgnost</h1>
        </div>

        <p className="text-sm m-0 p-0 text-sidebar-foreground/70 ">
          EMS Platform
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {items.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          const showBadge = label === "Communications" && unreadCount > 0;
          return (
            <Link key={href} href={href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-between gap-3 ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                </div>
                {showBadge && (
                  <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-sidebar-border space-y-3">
        {user && (
          <div className="px-3 py-2 bg-sidebar-accent/20 rounded-lg">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/70 capitalize">
              {user.role}
            </p>
          </div>
        )}
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  );
}
