"use client";

import { useAuthStore } from "@/lib/store";
import { useThemeStore } from "@/lib/theme";
import { useRouter } from "next/navigation";
import { Moon, Sun, LogOut } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { isDarkMode, toggleDarkMode } = useThemeStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="flex h-16 items-center justify-between px-6 ml-64">
        <div className="text-lg font-semibold text-slate-900 dark:text-white">
          Book Management System
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-slate-600 dark:text-slate-300">
            <p>{user?.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {user?.role}
            </p>
          </div>

          <button
            onClick={toggleDarkMode}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
            title={isDarkMode ? "Light mode" : "Dark mode"}
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600" />
            )}
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
