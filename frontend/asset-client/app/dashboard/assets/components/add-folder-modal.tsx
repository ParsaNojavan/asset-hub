"use client";

import { useState } from "react";
import Modal from "@/app/components/modal";
import { FolderPlus, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface AddFolderModalProps {
  open: boolean;
  onClose: () => void;
  parentFolderId?: string | null;
}

export default function AddFolderModal({
  open,
  onClose,
  parentFolderId,
}: AddFolderModalProps) {
  const [name, setName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const router = useRouter();

  const handleClose = () => {
    setName("");
    setIsCreating(false);
    onClose();
  };

  const handleCreate = async () => {
    if (!name.trim()) {
      toast.error("Folder name is required");
      return;
    }

    setIsCreating(true);

    const payload: any = { name: name.trim() };
    if (parentFolderId) {
      payload.ParentFolderId = parentFolderId;
    }

    try {
      const res = await fetch("/api/folders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        toast.error("Failed to create folder");
        setIsCreating(false);
        return;
      }

      toast.success("Folder created successfully");
      handleClose();
      router.refresh();
    } catch {
      toast.error("Server error");
      setIsCreating(false);
    }
  };

  if (!open) return null;

  return (
    <Modal open={open} onClose={handleClose} title="Create Folder">
      <div className="flex flex-col gap-5">
        {/* Input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-zinc-400">
            Folder Name
          </label>
          <input
            type="text"
            autoFocus
            disabled={isCreating}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && name.trim() && !isCreating) {
                handleCreate();
              }
            }}
            placeholder="e.g. Project Assets"
            className="w-full rounded-lg border border-zinc-800 bg-container px-3.5 py-2.5 text-sm text-[text-color] placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500 disabled:opacity-50"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-800/80 pt-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={isCreating}
            className="cursor-pointer rounded-lg border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleCreate}
            disabled={isCreating || !name.trim()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
          >
            {isCreating ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Creating...</span>
              </>
            ) : (
              <>
                <FolderPlus size={16} />
                <span>Create</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}