import { Button } from "./ui/button";
import {
  User,
  Building2,
  Briefcase,
  Settings,
  LogOut,
  Shield,
} from "lucide-react";
import { useAppSelector } from "@/lib/store-hook";
import { useAppDispatch } from "@/lib/store-hook";
import { logout } from "@/store/user-slice";

interface Props {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const roleColors: Record<string, { bg: string; text: string; label: string }> =
  {
    SUPER_ADMIN: {
      bg: "bg-purple-100",
      text: "text-purple-700",
      label: "Super Admin",
    },
    ADMIN: { bg: "bg-blue-100", text: "text-blue-700", label: "Admin" },
    STAFF: { bg: "bg-green-100", text: "text-green-700", label: "Staff" },
    AUDITOR: { bg: "bg-orange-100", text: "text-orange-700", label: "Auditor" },
    USER: { bg: "bg-gray-100", text: "text-gray-700", label: "User" },
  };

const DisplayProfile = ({ open, setOpen }: Props) => {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const role = user?.role ?? "USER";
  const roleStyle = roleColors[role] ?? roleColors.USER;

  // Get initials from name
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  const handleLogout = () => {
    dispatch(logout());
    setOpen(false);
  };

  return (
    <main
      className={`absolute right-2 top-12 w-72 bg-white rounded-xl border border-gray-100
      transition-all duration-200 ease-out shadow-xl z-50
      ${open ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-2 scale-95 pointer-events-none"}`}
    >
      {/* User Info */}
      <section className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          {/* Avatar with initials */}
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center flex-shrink-0 shadow-sm">
            <span className="text-sm font-bold text-white">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">
              {user?.name ?? "Unknown User"}
            </h3>
            <p className="text-xs text-gray-500 truncate">
              {user?.email ?? "No email"}
            </p>
          </div>
        </div>

        {/* Role Badge */}
        <div className="mt-3 flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${roleStyle.bg} ${roleStyle.text}`}
          >
            <Shield className="w-3 h-3" />
            {roleStyle.label}
          </span>
        </div>
      </section>

      {/* Company Info */}
      {user?.company && (
        <section className="px-3 py-2 border-b border-gray-100">
          <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-gray-600">
            <Building2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="text-sm truncate">{user.company.name}</span>
          </div>
        </section>
      )}

      {/* Actions */}
      <section className="p-2">
        <button
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          onClick={() => setOpen(false)}
        >
          <Settings className="w-4 h-4 text-gray-400" />
          Settings
        </button>
        <button
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </section>

      {/* Footer */}
      <div className="px-4 py-2.5 border-t border-gray-100 bg-gray-50 rounded-b-xl">
        <p className="text-xs text-gray-400 text-center">Orbgnost EMS</p>
      </div>
    </main>
  );
};

export default DisplayProfile;
