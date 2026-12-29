"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import Modal from "@/app/components/modal";
import { SmartImage } from "@/app/components/SmartImage";
import { useAuthStore } from "@/app/stores/auth-store";

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export default function EditProfileModal({ open, onClose }: ModalProps) {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  const [name, setName] = useState(user?.userName ?? "");
  const [avatarPreview, setAvatarPreview] = useState<string>(user?.imgUrl ?? "");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setName(user?.userName ?? "");
    setAvatarPreview(user?.imgUrl ?? "");
    setAvatarFile(null);
  }, [open, user?.userName, user?.imgUrl]);

  useEffect(() => {
    return () => {
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, []);

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }

    const previewUrl = URL.createObjectURL(file);
    blobUrlRef.current = previewUrl;
    setAvatarFile(file);
    setAvatarPreview(previewUrl);
  }

  async function handleSave() {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("UserName", name);

      if (avatarFile) {
        formData.append("Image", avatarFile);
      }

      const res = await fetch("/api/user/update-profile", {
        method: "PATCH",
        body: formData,
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");

      const nextImgUrl =
        data?.imgUrl ?? data?.user?.imgUrl ?? user?.imgUrl ?? "";

      if (user) {
        setUser({
          ...user,
          userName: name || user.userName,
          imgUrl: nextImgUrl,
        });
      }

      toast.success("Profile updated successfully");
      onClose();
    } catch (err: any) {
      toast.error(err?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Edit Profile">
      <div className="space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <SmartImage
            src={avatarPreview}
            alt="Avatar Preview"
            fallbackText={name || user?.userName || user?.email || "U"}
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-full border border-zinc-700/70 bg-zinc-800 object-cover"
          />

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleAvatarChange}
            className="hidden"
          />

          <div className="space-y-1">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
            >
              <span>Change Avatar</span>
            </button>
            <p className="text-[11px] text-zinc-500">
              JPG, PNG or WebP. Recommended square image.
            </p>
          </div>
        </div>

        {/* Name */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-zinc-400">Username</label>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-zinc-800 bg-container px-3.5 py-2.5 text-sm text-foreground transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="cursor-pointer rounded-xl border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 size={15} className="animate-spin text-white" />}
            <span>{loading ? "Updating..." : "Save Changes"}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}