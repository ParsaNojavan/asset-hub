"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FolderKanban,
  Inbox,
  Send,
  Settings,
  Sparkles,
  UploadCloud,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const quickCards = [
  {
    href: "/dashboard/assets",
    icon: FolderKanban,
    title: "Asset Management",
    badge: "Files & Folders",
    description:
      "Upload, organize, rename, and manage all your files and folders in one fast workspace.",
  },
  {
    href: "/dashboard/inbox",
    icon: Inbox,
    title: "Shared With Me",
    badge: "Inbox",
    description:
      "Access files and folders that teammates or other users have securely shared with you.",
  },
  {
    href: "/dashboard/outbox",
    icon: Send,
    title: "Shared By Me",
    badge: "Outbox",
    description:
      "Manage your shared assets, control user permissions, and revoke access anytime.",
  },
];

export default function DashboardHome() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative flex min-h-[calc(100vh-5rem)] justify-center overflow-hidden px-4 py-10 sm:px-8">
      {/* Subtle Ambient Emerald Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div
        className={`relative z-10 w-full max-w-6xl transition-all duration-700 ease-out ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Welcome Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-400">
            <Sparkles size={13} />
            <span>AssetHub Workspace</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome to <span className="text-emerald-500">AssetHub</span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Manage your assets, collaborate with your team, and keep everything
            organized and secure in one place.
          </p>

          {/* Primary Quick Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/dashboard/assets"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600"
            >
              <UploadCloud size={16} className="text-white" />
              <span>Open My Assets</span>
            </Link>

            <Link
              href="/dashboard/setting"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-container/60 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-emerald-500/40 hover:bg-container"
            >
              <Settings size={16} className="text-emerald-400" />
              <span>Workspace Settings</span>
            </Link>
          </div>
        </div>

        {/* Interactive Feature / Navigation Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {quickCards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-container/50 p-6 text-left backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-container/80 hover:shadow-xl hover:shadow-emerald-500/5 ${
                  loaded
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                {/* Top Hover Highlight */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition duration-300 group-hover:scale-105 group-hover:bg-emerald-500/15">
                    <Icon size={23} />
                  </div>

                  <span className="rounded-full border border-zinc-800 bg-zinc-950/50 px-2.5 py-1 text-[10px] font-medium text-zinc-400">
                    {item.badge}
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <ArrowUpRight
                    size={16}
                    className="text-zinc-500 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400"
                  />
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Bottom Subtle Security Note */}
        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-zinc-500">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span>Your files and shared links are protected with access control.</span>
        </div>
      </div>
    </div>
  );
}