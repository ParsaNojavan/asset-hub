"use client";

import { useMemo, useState } from "react";
import { createIconGetter } from "@/utils/getIcon";
import Link from "next/link";
import {
  Share2,
  Trash2,
  Download,
  Edit,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import Modal from "@/app/components/modal";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import RenameModal from "./rename-modal";

type Asset = {
  fileName: string;
  id: string;
  contentType: string;
};

export default function AssetGrid({ assets }: { assets: Asset[] }) {
  const router = useRouter();
  const getIcon = useMemo(() => {
    return createIconGetter({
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

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const openDelete = (asset: Asset) => {
    setSelectedAsset(asset);
    setDeleteOpen(true);
  };

  const openShare = (asset: Asset) => {
    setSelectedAsset(asset);
    setShareOpen(true);
  };

  const openRename = (asset: Asset) => {
    setSelectedAsset(asset);
    setRenameOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedAsset) return;
    try {
      setIsDeleting(true);
      const res = await fetch(
        `http://localhost:3000/api/asset/delete/${selectedAsset.id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (!res.ok) {
        toast.error("Failed to delete asset");
        return;
      }

      toast.success("Asset deleted successfully");
      setDeleteOpen(false);
      router.refresh();
    } catch {
      toast.error("Server error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleShare = async () => {
    if (!selectedAsset) return;
    try {
      setIsSharing(true);
      const res = await fetch(
        `http://localhost:3000/api/asset/share/${selectedAsset.id}`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      if (!res.ok) {
        toast.error("Failed to share the asset");
        return;
      }

      toast.success("Asset shared successfully");
      setShareOpen(false);
    } catch {
      toast.error("Server error");
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <>
      {/* FILE GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-8">
        {assets.map((file) => (
          <div key={file.id} className="flex flex-col items-center group">
            {/* LINK (Icon + Name) */}
            <Link
              href={`/dashboard/assets/${file.id}`}
              className="flex flex-col items-center cursor-pointer transition-transform group-hover:scale-105"
            >
              <img
                src={getIcon(file.contentType)}
                alt="file icon"
                width={50}
                height={50}
                className="text-zinc-400 object-contain"
              />

              <span className="text-sm text-[small-text-color] mt-2 text-center w-24 truncate">
                {file.fileName}
              </span>
            </Link>

            {/* ACTION BUTTONS */}
            <div className="flex gap-2 mt-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800/80 backdrop-blur-md p-1.5 rounded-lg border border-zinc-700/50">
              <button
                onClick={() => openShare(file)}
                className="p-1 hover:bg-zinc-600 rounded text-zinc-400 hover:text-white cursor-pointer"
              >
                <Share2 size={14} />
              </button>

              <a
                href={`/api/asset/download/${file.id}`}
                className="p-1 hover:bg-zinc-600 rounded text-zinc-400 hover:text-white cursor-pointer"
              >
                <Download size={14} />
              </a>

              <button
                onClick={() => openRename(file)}
                className="p-1 hover:bg-amber-600 rounded text-zinc-400 hover:text-white cursor-pointer transition-colors"
              >
                <Edit size={14} />
              </button>

              <button
                onClick={() => openDelete(file)}
                className="p-1 hover:bg-red-500/80 rounded text-zinc-400 hover:text-white cursor-pointer"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DELETE MODAL */}
      <Modal
        open={deleteOpen}
        onClose={() => !isDeleting && setDeleteOpen(false)}
        title="Delete Asset"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3.5 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
              <AlertTriangle size={18} />
            </div>
            <div className="min-w-0 space-y-1">
              <h4 className="truncate text-sm font-semibold text-foreground">
                Delete {selectedAsset?.fileName}?
              </h4>
              <p className="text-xs leading-relaxed text-zinc-400">
                This action cannot be undone. This asset will be deleted
                permanently.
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

      {/* SHARE MODAL */}
      <Modal
        open={shareOpen}
        onClose={() => !isSharing && setShareOpen(false)}
        title="Share Asset"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3.5 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
              <Share2 size={18} />
            </div>
            <div className="min-w-0 space-y-1">
              <h4 className="truncate text-sm font-semibold text-foreground">
                Share {selectedAsset?.fileName}?
              </h4>
              <p className="text-xs leading-relaxed text-zinc-400">
                This will add the file to your Outbox so you can invite and
                manage users anytime.
              </p>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2.5 border-t border-zinc-800/80 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={isSharing}
              onClick={() => setShareOpen(false)}
              className="cursor-pointer rounded-lg border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={isSharing}
              onClick={handleShare}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:opacity-60"
            >
              {isSharing && <Loader2 size={15} className="animate-spin" />}
              <span>{isSharing ? "Sharing..." : "Yes, Share"}</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* RENAME MODAL */}
      <RenameModal
        open={renameOpen}
        onClose={() => setRenameOpen(false)}
        Id={selectedAsset?.id}
        endpoint="http://localhost:3000/api/asset/rename"
      />
    </>
  );
}