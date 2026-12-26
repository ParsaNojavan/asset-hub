"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import Modal from "@/app/components/modal";
import { UploadCloud, FileText, X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  folderId?: string | null;
  folderPath: string;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function UploadModal({
  open,
  onClose,
  folderId,
  folderPath,
}: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  const handleClose = () => {
    setFile(null);
    setIsDragging(false);
    setIsUploading(false);
    onClose();
  };

  const handleBrowse = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (isUploading) return;
    const f = e.dataTransfer.files?.[0] || null;
    setFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);

    const safeFolderPath = folderPath ?? "";
    const fullPath =
      safeFolderPath === ""
        ? file.name
        : safeFolderPath.endsWith("/")
          ? safeFolderPath + file.name
          : safeFolderPath + "/" + file.name;

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("path", fullPath);
      if (folderId) formData.append("folderId", folderId);

      const res = await fetch("/api/asset/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!res.ok) {
        toast.error("Upload failed");
        setIsUploading(false);
        return;
      }

      toast.success("File uploaded successfully");
      handleClose();
      router.refresh();
    } catch {
      toast.error("Upload failed");
      setIsUploading(false);
    }
  };

  if (!open) return null;

  return (
    <Modal open={open} onClose={handleClose} title="Upload File">
      <div className="flex flex-col gap-5">
        {/* Drop Zone */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            if (!isUploading) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onClick={() => !isUploading && inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center transition-colors ${
            isDragging
              ? "border-emerald-500 bg-emerald-500/5"
              : "border-zinc-700 bg-container hover:border-zinc-600 hover:bg-zinc-900/50"
          } ${isUploading ? "pointer-events-none opacity-60" : ""}`}
        >
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-800/80 text-zinc-300">
            <UploadCloud size={22} />
          </div>
          <p className="text-sm font-medium text-[text-color]">
            Drag & drop your file here
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            or click to browse from your device
          </p>

          <input
            ref={inputRef}
            type="file"
            className="hidden"
            onChange={handleBrowse}
            disabled={isUploading}
          />
        </div>

        {/* Selected File */}
        {file && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-emerald-500">
                <FileText size={18} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-zinc-200">
                  {file.name}
                </p>
                <p className="text-xs text-zinc-500">
                  {formatFileSize(file.size)}
                </p>
              </div>
            </div>

            {!isUploading ? (
              <button
                type="button"
                onClick={() => setFile(null)}
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-red-500"
              >
                <X size={15} />
              </button>
            ) : (
              <Loader2 size={18} className="shrink-0 animate-spin text-emerald-500" />
            )}
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-800/80 pt-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={isUploading}
            className="cursor-pointer rounded-lg border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleUpload}
            disabled={!file || isUploading}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
          >
            {isUploading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <span>Upload</span>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}