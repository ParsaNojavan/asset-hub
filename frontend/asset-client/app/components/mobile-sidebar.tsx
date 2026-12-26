"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Folder,
  Share2,
  Inbox,
  Settings,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import UserAvatar from "./user-avatar";
import { useAuthStore } from "../stores/auth-store";

const menuItems = [
  { name: "My Assets", icon: Folder, path: "/dashboard/assets" },
  { name: "Outbox", icon: Share2, path: "/dashboard/outbox" },
  { name: "Inbox", icon: Inbox, path: "/dashboard/inbox" },
  { name: "Settings", icon: Settings, path: "/dashboard/setting" },
];

export default function MobileSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const user = useAuthStore((s) => s.user);

  const handleLogout = async () => {
    setOpen(false);
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    router.refresh();
  };

  return (
    <>
      {/* Hamburger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="sm:hidden fixed top-4 right-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 bg-container text-foreground shadow-sm"
      >
        <Menu size={20} />
      </button>

      {/* Backdrop */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm sm:hidden"
        />
      )}

      {/* Drawer */}
      <aside
        className={`
          fixed top-0 left-0 z-50 flex h-screen w-64 flex-col
          border-r border-zinc-800 bg-background
          transform transition-transform duration-300 ease-in-out sm:hidden
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex h-20 items-center justify-between border-b border-zinc-800 px-4">
          <Link
            href="/dashboard/assets"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5"
          >
            <img
              src="/logo.png"
              alt="AssetHub"
              className="h-9 w-9 object-contain"
            />
            <span className="text-lg font-bold tracking-wide text-foreground">
              AssetHub
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-container hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-2.5 py-3">
          {menuItems.map((item) => {
            const isActive = pathname.startsWith(item.path);
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setOpen(false)}
                className={`
                  flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                  ${
                    isActive
                      ? "bg-emerald-600 text-white"
                      : "text-zinc-400 hover:bg-container hover:text-emerald-500"
                  }
                `}
              >
                <Icon size={19} className="shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={handleLogout}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-container hover:text-red-500"
          >
            <LogOut size={19} className="shrink-0" />
            <span>Logout</span>
          </button>
        </nav>

        {/* Footer */}
        <div className="mt-auto border-t border-zinc-800 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <UserAvatar size={8} urlPath="/dashboard/setting" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-foreground">
                {user?.userName}
              </p>
              <p className="truncate text-[11px] text-zinc-500">Free Plan</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}