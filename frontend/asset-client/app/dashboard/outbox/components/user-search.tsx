"use client";

import { STORAGE_PUBLIC_URL } from "../../../../lib/config";
import { X, Search, Plus, Check, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type Result = {
  userId: string;
  imgUrl: string;
  username: string;
  email?: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  assetId: string;
};

function UserSkeleton() {
  return (
    <div className="flex animate-pulse items-center justify-between px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-zinc-800" />
        <div className="flex flex-col gap-2">
          <div className="h-3 w-28 rounded bg-zinc-800" />
          <div className="h-2.5 w-40 rounded bg-zinc-800/80" />
        </div>
      </div>
      <div className="h-5 w-5 rounded-md bg-zinc-800" />
    </div>
  );
}

export default function SearchModal({ open, onClose, assetId }: Props) {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => setMounted(true), []);

  const toggleId = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      setSelected([]);
      setLoading(false);
      setSubmitting(false);
    }
  }, [open]);

  // SEARCH REQUEST
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `/api/user/search-users?q=${encodeURIComponent(
            query
          )}`,
          {
            signal: controller.signal,
            credentials: "include",
          }
        );

        if (!res.ok) throw new Error("failed");
        const data = await res.json();
        setResults(data);
      } catch (err) {
        if (err instanceof DOMException) return;
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  const handleShare = async () => {
    if (selected.length === 0) return;

    try {
      setSubmitting(true);
      const res = await fetch("/api/asset/share-asset", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          assetId,
          recipients: selected,
        }),
      });

      if (!res.ok) {
        toast.error("Failed to share asset");
        return;
      }

      toast.success("Shared successfully");
      setSelected([]);
      onClose();
      router.refresh();
    } catch {
      toast.error("Error sharing asset");
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted || !open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-start justify-center px-4 pt-[12vh]">
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className={clsx(
          "relative w-full max-w-lg overflow-hidden rounded-2xl",
          "border border-zinc-800 bg-zinc-950/95 shadow-2xl shadow-black/70 backdrop-blur-xl",
          "animate-[fadeInScale_0.18s_ease-out]"
        )}
      >
        {/* Search Input Header */}
        <div className="flex items-center border-b border-zinc-800/80 px-4 py-3.5">
          <Search className="text-foreground shrink-0" size={18} />

          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users by username or email..."
            className="flex-1 bg-transparent px-3 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none"
          />

          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-800 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-80 overflow-y-auto py-2 no-scrollbar">
          {loading && (
            <>
              <UserSkeleton />
              <UserSkeleton />
              <UserSkeleton />
            </>
          )}

          {!loading && !query.trim() && (
            <div className="px-4 py-10 text-center text-xs text-zinc-500">
              Start typing to search for users to share this asset with.
            </div>
          )}

          {!loading && results.length === 0 && query.trim() && (
            <div className="px-4 py-10 text-center text-sm text-zinc-500">
              No users found for &quot;{query}&quot;
            </div>
          )}

          {!loading &&
            results.map((item) => {
              const isSelected = selected.includes(item.userId);
              return (
                <button
                  key={item.userId}
                  type="button"
                  onClick={() => toggleId(item.userId)}
                  className={clsx(
                    "flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left transition",
                    isSelected
                      ? "bg-emerald-500/10"
                      : "hover:bg-zinc-900/70"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={`${STORAGE_PUBLIC_URL}/${item.imgUrl}`}
                      alt={item.username}
                      className="h-10 w-10 shrink-0 rounded-full border border-zinc-700/80 bg-zinc-800 object-cover"
                    />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-zinc-100">
                        {item.username}
                      </p>
                      {item.email && (
                        <p className="truncate text-xs text-zinc-500">
                          {item.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    className={clsx(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition",
                      isSelected
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-zinc-600 bg-transparent"
                    )}
                  >
                    {isSelected && <Check size={13} strokeWidth={3} />}
                  </div>
                </button>
              );
            })}
        </div>

        {/* Footer Action */}
        {!loading && results.length > 0 && (
          <div className="flex items-center justify-between border-t border-zinc-800/80 bg-zinc-900/40 px-4 py-3">
            <span className="text-xs text-zinc-400">
              {selected.length} selected
            </span>

            <button
              type="button"
              disabled={selected.length === 0 || submitting}
              onClick={handleShare}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2 text-xs font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting ? (
                <Loader2 size={15} className="animate-spin text-white" />
              ) : (
                <Plus size={15} className="text-white" />
              )}
              <span>{submitting ? "Sharing..." : "Add Users"}</span>
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}