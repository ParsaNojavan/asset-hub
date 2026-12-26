"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Folder,
  Share2,
  Inbox,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "@/app/stores/auth-store";
import UserAvatar from "./user-avatar";

const menuItems = [
  { name: "My Assets", icon: Folder, path: "/dashboard/assets" },
  { name: "Outbox", icon: Share2, path: "/dashboard/outbox" },
  { name: "Inbox", icon: Inbox, path: "/dashboard/inbox" },
  { name: "Settings", icon: Settings, path: "/dashboard/setting" },
];

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const user = useAuthStore((s) => s.user);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    router.refresh();
  };

  return (
    <aside
      className={`
        relative z-40 hidden h-screen shrink-0 flex-col border-r border-zinc-800
        transition-all duration-300 ease-in-out sm:flex
        ${isCollapsed ? "w-[72px]" : "w-60"}
      `}
    >
      {/* Collapse Toggle Button */}
      <button
        type="button"
        onClick={() => setIsCollapsed((prev) => !prev)}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="
          absolute -right-3 top-7 z-50 flex h-6 w-6 cursor-pointer items-center justify-center
          rounded-full border border-zinc-800 bg-container text-zinc-400
          shadow-sm transition-colors hover:text-foreground
        "
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Brand Section */}
      <div className="flex h-20 items-center px-4 overflow-hidden">
        <div className="flex w-10 shrink-0 justify-center">
          <img
            src="/logo.png"
            alt="AssetHub"
            className="h-9 w-9 object-contain"
          />
        </div>
        <span
          className={`
            ml-2.5 whitespace-nowrap text-lg font-bold tracking-wide text-foreground
            transition-all duration-300
            ${isCollapsed ? "invisible w-0 opacity-0" : "visible w-auto opacity-100"}
          `}
        >
          AssetHub
        </span>
      </div>

      {/* Menu Items */}
      <nav className="flex flex-1 flex-col gap-1.5 px-2.5 py-2 overflow-hidden">
        {menuItems.map((item) => {
          const isActive = pathname.startsWith(item.path);
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              title={isCollapsed ? item.name : undefined}
              className={`
                group flex items-center rounded-lg px-2.5 py-2.5 transition-colors
                ${
                  isActive
                    ? "bg-emerald-600 text-white"
                    : "text-zinc-400 hover:bg-container hover:text-emerald-500"
                }
              `}
            >
              <div className="flex w-8 shrink-0 justify-center">
                <Icon size={19} className="shrink-0" />
              </div>

              <span
                className={`
                  ml-2.5 whitespace-nowrap text-sm font-medium transition-all duration-300
                  ${isCollapsed ? "invisible w-0 opacity-0" : "visible w-auto opacity-100"}
                `}
              >
                {item.name}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleLogout}
          title={isCollapsed ? "Logout" : undefined}
          className="
            group flex cursor-pointer items-center rounded-lg px-2.5 py-2.5
            text-zinc-400 transition-colors hover:bg-container hover:text-red-500
          "
        >
          <div className="flex w-8 shrink-0 justify-center">
            <LogOut size={19} className="shrink-0" />
          </div>

          <span
            className={`
              ml-2.5 whitespace-nowrap text-sm font-medium transition-all duration-300
              ${isCollapsed ? "invisible w-0 opacity-0" : "visible w-auto opacity-100"}
            `}
          >
            Logout
          </span>
        </button>
      </nav>

      {/* Footer / User Profile */}
      <div className="mt-auto border-t border-zinc-800 px-3.5 py-3.5 overflow-hidden">
        <div className="flex items-center">
          <div className="flex w-10 shrink-0 justify-center">
            <UserAvatar size={8} urlPath="/dashboard/setting" />
          </div>

          <div
            className={`
              ml-2.5 min-w-0 flex-1 transition-all duration-300
              ${isCollapsed ? "hidden w-0 opacity-0" : "block opacity-100"}
            `}
          >
            <p className="truncate text-xs font-medium text-foreground">
              {user?.userName}
            </p>
            <p className="truncate text-[11px] text-zinc-500">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}