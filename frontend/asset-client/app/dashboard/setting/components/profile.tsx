"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import EditProfileModal from "./edit-profile";
import { useAuthStore } from "@/app/stores/auth-store";
import UserAvatar from "@/app/components/user-avatar";

const EditProfile = () => {
  const [editOpen, setEditOpen] = useState(false);
  const user = useAuthStore((s) => s.user);

  return (
    <>
      <section className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* Left Label */}
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-foreground">Profile</h2>
          <p className="text-sm leading-relaxed text-zinc-500">
            Update your public profile information and personal details.
          </p>
        </div>

        {/* Right Card */}
        <div className="md:col-span-2">
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-zinc-800/80 bg-container/60 p-6 backdrop-blur-sm transition hover:border-zinc-700/80 sm:flex-row">
            <UserAvatar size={16} urlPath="" />

            <div className="flex flex-col text-center sm:text-left">
              <span className="text-base font-semibold text-foreground">
                {user?.userName || "User"}
              </span>
              <span className="text-sm text-zinc-500">{user?.email}</span>
            </div>

            <button
              onClick={() => setEditOpen(true)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/50 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-zinc-800 sm:ml-auto sm:w-auto"
            >
              <Pencil size={14} />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </section>

      <EditProfileModal open={editOpen} onClose={() => setEditOpen(false)} />
    </>
  );
};

export default EditProfile;