"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/lib/store";
import { useThemeStore } from "@/lib/theme";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { Toaster } from "sonner";
import { usePathname } from "next/navigation";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const token = useAuthStore((state) => state.token);

  const isAuthPage = pathname?.startsWith("/auth");
  const showLayout = token && !isAuthPage;

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Toaster position="top-right" theme={isDarkMode ? "dark" : "light"} />
      {showLayout && <Navbar />}
      <div className="flex flex-1">
        {showLayout && <Sidebar />}
        <main className={`flex-1 ${showLayout ? "ml-64" : ""}`}>
          {children}
        </main>
      </div>
    </>
  );
}
