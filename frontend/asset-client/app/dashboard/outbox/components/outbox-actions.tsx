"use client";

import { useState } from "react";
import { AlertTriangle, Loader2, Plus, Trash2 } from "lucide-react";
import SearchModal from "@/app/dashboard/outbox/components/user-search";
import Modal from "@/app/components/modal";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ActionButtons({ assetId }: { assetId: string }) {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [unshareOpen, setUnshareOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUnshare = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/share/unshare/${assetId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        toast.error("Failed to unshare asset");
        return;
      }

      setUnshareOpen(false);
      toast.success("Asset unshared successfully");
      router.push("/dashboard/outbox");
      router.refresh();
    } catch {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={() => setSearchOpen(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-600"
        >
          <Plus size={18} className="text-white" />
          <span>Add User</span>
        </button>

        <button
          onClick={() => setUnshareOpen(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-600 hover:text-white"
        >
          <Trash2 size={17} />
          <span>Unshare Asset</span>
        </button>
      </div>

      <SearchModal
        assetId={assetId}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <Modal
        open={unshareOpen}
        onClose={() => setUnshareOpen(false)}
        title="Unshare Asset"
      >
        <div className="space-y-6">
          <div className="flex items-start gap-3.5 rounded-2xl border border-red-500/20 bg-red-500/5 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-500">
              <AlertTriangle size={18} />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-foreground">
                Are you sure you want to unshare this asset?
              </h4>
              <p className="text-xs leading-relaxed text-zinc-400">
                All shared users will immediately lose access to this file.
              </p>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={loading}
              onClick={() => setUnshareOpen(false)}
              className="cursor-pointer rounded-xl border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={handleUnshare}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && (
                <Loader2 size={15} className="animate-spin text-white" />
              )}
              <span>{loading ? "Unsharing..." : "Yes, unshare"}</span>
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}