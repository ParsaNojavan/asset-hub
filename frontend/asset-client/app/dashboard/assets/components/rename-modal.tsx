"use client";

import { useState } from "react";
import Modal from "@/app/components/modal";
import { Loader2, Pencil } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface RenameModalProps {
  open: boolean;
  onClose: () => void;
  Id?: string | null;
  endpoint: string;
}

export default function RenameModal({
  open,
  onClose,
  Id,
  endpoint,
}: RenameModalProps) {
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleClose = () => {
    setName("");
    setIsLoading(false);
    onClose();
  };

  const handleRename = async () => {
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }

    setIsLoading(true);

    const payload: any = { name: name.trim() };

    if (Id) {
      if (endpoint.includes("folders")) {
        payload.FolderId = Id;
      }

      if (endpoint.includes("asset")) {
        payload.FileId = Id;
      }
    }

    try {
      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        toast.error("Rename failed");
        setIsLoading(false);
        return;
      }

      toast.success("Renamed successfully");
      handleClose();
      router.refresh();
    } catch {
      toast.error("Server error");
      setIsLoading(false);
    }
  };

  if (!open) return null;

  return (
    <Modal open={open} onClose={handleClose} title="Rename">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-zinc-400">New Name</label>
          <input
            type="text"
            autoFocus
            disabled={isLoading}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && name.trim() && !isLoading) {
                handleRename();
              }
            }}
            placeholder="Enter new name"
            className="w-full rounded-lg border border-zinc-800 bg-container px-3.5 py-2.5 text-sm text-[text-color] placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500 disabled:opacity-50"
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-800/80 pt-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={isLoading}
            className="cursor-pointer rounded-lg border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleRename}
            disabled={isLoading || !name.trim()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Pencil size={15} />
                <span>Rename</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}