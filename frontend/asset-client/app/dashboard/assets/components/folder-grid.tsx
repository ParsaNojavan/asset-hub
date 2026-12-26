"use client";

import Modal from "@/app/components/modal";
import { AlertTriangle, Edit, Loader2, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import RenameModal from "./rename-modal";
import { createFolderIconGetter } from "@/utils/getFolderIcon";

interface folder {
  name: string;
  id: string;
}

export function FolderGrid({ folders }: { folders: folder[] }) {
  const getFolderIcon = useMemo(() => {
    return createFolderIconGetter({
      client: () => {
        if (typeof document === "undefined") return "default";
        const value = `; ${document.cookie}`;
        const parts = value.split(`; iconPack=`);
        if (parts.length === 2)
          return parts.pop()?.split(";").shift() || "default";
        return "default";
      },
    });
  }, []);

  const router = useRouter();
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState<folder | null>(null);

  const openDelete = (folder: folder) => {
    setSelectedFolder(folder);
    setDeleteOpen(true);
  };

  const openRename = (folder: folder) => {
    setSelectedFolder(folder);
    setRenameOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedFolder) return;
    try {
      setIsDeleting(true);
      const res = await fetch(`/api/folders/delete/${selectedFolder.id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        toast.error("Failed to delete folder");
        return;
      }

      toast.success("Folder deleted successfully");
      setDeleteOpen(false);
      router.refresh();
    } catch {
      toast.error("Server error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
        {folders.map((f) => (
          <div
            key={f.id}
            className="flex flex-col items-center group cursor-pointer"
          >
            <Link
              href={`/dashboard/assets?folderId=${f.id}`}
              className="flex flex-col items-center group cursor-pointer"
            >
              <img
                width={60}
                src={getFolderIcon()}
                alt={f.name}
                className="text-blue-500 mb-2 transition-transform group-hover:scale-105"
              />
              <span className="text-sm text-[small-text-color]">{f.name}</span>
            </Link>

            <div className="flex gap-2 mt-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800/80 backdrop-blur-md p-1.5 rounded-lg border border-zinc-700/50">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  openDelete(f);
                }}
                className="p-1 hover:bg-red-500/80 rounded text-zinc-400 hover:text-white cursor-pointer"
              >
                <Trash2 size={14} />
              </button>
              <button
                onClick={() => openRename(f)}
                className="p-1 hover:bg-amber-600 rounded text-zinc-400 hover:text-white cursor-pointer transition-colors"
              >
                <Edit size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DELETE MODAL */}
      <Modal
        open={deleteOpen}
        onClose={() => !isDeleting && setDeleteOpen(false)}
        title="Delete Folder"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3.5 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
              <AlertTriangle size={18} />
            </div>
            <div className="min-w-0 space-y-1">
              <h4 className="truncate text-sm font-semibold text-foreground">
                Delete {selectedFolder?.name}?
              </h4>
              <p className="text-xs leading-relaxed text-zinc-400">
                This action cannot be undone. This folder and its contents will
                be deleted permanently.
              </p>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2.5 border-t border-zinc-800/80 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={isDeleting}
              onClick={() => setDeleteOpen(false)}
              className="cursor-pointer rounded-lg border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={isDeleting}
              onClick={handleDelete}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-60"
            >
              {isDeleting && <Loader2 size={15} className="animate-spin" />}
              <span>{isDeleting ? "Deleting..." : "Yes, Delete"}</span>
            </button>
          </div>
        </div>
      </Modal>

      <RenameModal
        open={renameOpen}
        onClose={() => setRenameOpen(false)}
        Id={selectedFolder?.id}
        endpoint="http://localhost:3000/api/folders/rename"
      />
    </>
  );
}