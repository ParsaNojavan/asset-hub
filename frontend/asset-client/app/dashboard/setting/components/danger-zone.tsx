"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import DeleteAccount from "./delete-account";

export default function DangerZone() {
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <section className="grid grid-cols-1 gap-8 border-t border-zinc-800/80 pt-10 md:grid-cols-3">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-red-500">Danger Zone</h2>
          <p className="text-sm leading-relaxed text-zinc-500">
            Deleting your account is permanent and cannot be undone.
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-red-500/20 bg-red-500/5 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-500">
                <AlertTriangle size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Delete Account
                </h3>
                <p className="text-xs text-zinc-500">
                  Permanently remove your account and all stored assets.
                </p>
              </div>
            </div>

            <button
              onClick={() => setDeleteOpen(true)}
              className="w-full cursor-pointer rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-600 hover:text-white sm:w-auto"
            >
              Delete Account
            </button>
          </div>
        </div>
      </section>

      <DeleteAccount open={deleteOpen} onClose={() => setDeleteOpen(false)} />
    </>
  );
}