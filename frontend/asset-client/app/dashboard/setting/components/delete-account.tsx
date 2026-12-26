"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import Modal from "@/app/components/modal";

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DeleteAccount({ open, onClose }: ModalProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/user/delete-account", {
        method: "DELETE",
      });

      if (!res.ok) {
        const text = await res.text();
        let error = text;

        try {
          const json = JSON.parse(text);
          error = json.message || text;
        } catch { }

        toast.error(error);
        return;
      }

      toast.success("Account deleted successfully");
      router.replace("/login");
    } catch {
      toast.error("Failed to delete account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Delete Account">
      <div className="space-y-6">
        <div className="flex items-start gap-3.5 rounded-2xl border border-red-500/20 bg-red-500/5 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-500">
            <AlertTriangle size={18} />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-foreground">
              Are you sure you want to delete your account?
            </h4>
            <p className="text-xs leading-relaxed text-zinc-400">
              This action is permanent and cannot be undone. All your assets,
              shared links, and settings will be permanently removed.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleDelete}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 size={15} className="animate-spin text-white" />}
            <span>{loading ? "Deleting..." : "Yes, delete my account"}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}