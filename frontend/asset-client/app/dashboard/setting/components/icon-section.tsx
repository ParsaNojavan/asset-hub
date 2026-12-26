"use client";

import { AppWindow, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const ICON_PACKS = [
  { id: "Windows", icon: <AppWindow size={20} />, label: "Windows 11" },
];

export default function IconSection() {
  const router = useRouter();
  const [activePack, setActivePack] = useState<string>("Windows");

  useEffect(() => {
    const savedPack = document.cookie
      .split("; ")
      .find((row) => row.startsWith("iconPack="))
      ?.split("=")[1];

    if (savedPack) {
      setActivePack(savedPack);
    }
  }, []);

  const handleSelect = (id: string) => {
    setActivePack(id);
    document.cookie = `iconPack=${id}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };

  return (
    <section className="grid grid-cols-1 gap-8 border-t border-zinc-800/80 pt-10 md:grid-cols-3">
      <div className="space-y-1">
        <h2 className="text-base font-semibold text-foreground">Icon Pack</h2>
        <p className="text-sm leading-relaxed text-zinc-500">
          Swap the default icons with platform-styled icon packs.
        </p>
      </div>

      <div className="md:col-span-2 space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground">Style</label>
          <p className="mt-0.5 text-xs text-zinc-500">
            Choose between different OS-inspired icon appearances.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {ICON_PACKS.map((pack) => {
            const isActive = activePack === pack.id;

            return (
              <button
                key={pack.id}
                onClick={() => handleSelect(pack.id)}
                className={`group relative flex cursor-pointer flex-col items-center gap-3 rounded-2xl border p-5 transition-all duration-200 ${
                  isActive
                    ? "border-emerald-500/70 bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30"
                    : "border-zinc-800/80 bg-container/50 text-zinc-400 hover:border-zinc-700 hover:bg-container/80 hover:text-foreground"
                }`}
              >
                {isActive && (
                  <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check size={12} strokeWidth={3} />
                  </span>
                )}

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-zinc-900/60 text-zinc-400 group-hover:text-emerald-400"
                  }`}
                >
                  {pack.icon}
                </div>

                <span className="text-sm font-medium">{pack.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}