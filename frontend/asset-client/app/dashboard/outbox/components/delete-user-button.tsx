"use client";

import { useState } from "react";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import Modal from "@/app/components/modal";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function DeleteUserButton({
  userId,
  shareId,
}: {
  userId: string;
  shareId: string;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRemove = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/share/unshare-user", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "DELETE",
        body: JSON.stringify({
          reciverId: userId,
          shareId: shareId,
        }),
      });

      if (res.status === 204 || res.ok) {
        toast.success("User removed from share");
        setOpen(false);
        router.refresh();
      } else {
        toast.error("Failed to remove user");
      }
    } catch {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="text-right">
        <button
          type="button"
          onClick={() => setOpen(true)}
          title="Remove user"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-transparent text-zinc-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-500"
        >
          <Trash2 size={17} />
        </button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Remove User">
        <div className="space-y-6">
          <div className="flex items-start gap-3.5 rounded-2xl border border-red-500/20 bg-red-500/5 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-500">
              <AlertTriangle size={18} />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-foreground">
                Are you sure you want to remove this user?
              </h4>
              <p className="text-xs leading-relaxed text-zinc-400">
                This user will no longer be able to view or download the
                selected asset.
              </p>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={loading}
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-xl border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={handleRemove}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && (
                <Loader2 size={15} className="animate-spin text-white" />
              )}
              <span>{loading ? "Removing..." : "Yes, unshare"}</span>
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}