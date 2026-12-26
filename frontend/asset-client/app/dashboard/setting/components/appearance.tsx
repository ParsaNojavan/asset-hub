"use client";

import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function AppearanceSection() {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "system";
    applyTheme(saved);
    setTheme(saved);
  }, []);

  function applyTheme(t: string) {
    const html = document.documentElement;
    html.classList.remove("light", "dark", "system");
    html.classList.add(t);

    localStorage.setItem("theme", t);
    setTheme(t);
  }

  const themes = [
    { id: "light", icon: <Sun size={20} />, label: "Light" },
    { id: "dark", icon: <Moon size={20} />, label: "Dark" },
    { id: "system", icon: <Monitor size={20} />, label: "System" },
  ];

  return (
    <section className="grid grid-cols-1 gap-8 border-t border-zinc-800/80 pt-10 md:grid-cols-3">
      <div className="space-y-1">
        <h2 className="text-base font-semibold text-foreground">Appearance</h2>
        <p className="text-sm leading-relaxed text-zinc-500">
          Choose how AssetHub looks on your device.
        </p>
      </div>

      <div className="md:col-span-2 space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground">Theme</label>
          <p className="mt-0.5 text-xs text-zinc-500">
            Select your preferred color scheme or sync automatically with your
            system.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {themes.map((t) => {
            const isActive = theme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => applyTheme(t.id)}
                className={`group relative flex cursor-pointer flex-col items-center gap-3 rounded-2xl border p-5 transition-all duration-200 ${isActive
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
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${isActive
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-zinc-900/60 text-zinc-400 group-hover:text-emerald-400"
                    }`}
                >
                  {t.icon}
                </div>

                <span className="text-sm font-medium">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}