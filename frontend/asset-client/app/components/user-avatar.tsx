"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/app/stores/auth-store";

const STORAGE_HOSTS = new Set([
  "87.107.146.64",
  "asset-hub.ir",
  "www.asset-hub.ir",
  "localhost",
  "127.0.0.1",
]);

function toProxiedMediaPath(pathname: string, search = ""): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const normalized = cleanPath.replace(/^\/api\/media(\/api\/media)+/, "/api/media");
  const basePath = normalized.startsWith("/api/media/")
    ? normalized
    : `/api/media${normalized}`;
  return `${basePath}${search}`;
}

export function resolveMediaUrl(raw?: string | null): string {
  if (!raw) return "/images/default-avatar.png";
  const trimmed = raw.trim();
  if (!trimmed) return "/images/default-avatar.png";

  const Img = (
    <img
      src={`http://localhost:5027/${cacheBypassUrl}`}
      className={`h-${size} w-${size} rounded-full object-cover`}
    />
  );

  if (trimmed.startsWith("/api/media/")) {
    return toProxiedMediaPath(trimmed);
  }

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const isStorageOrigin =
        parsed.port === "5027" || STORAGE_HOSTS.has(parsed.hostname);

      if (isStorageOrigin) {
        return toProxiedMediaPath(parsed.pathname, parsed.search);
      }

      if (
        typeof window !== "undefined" &&
        window.location.protocol === "https:" &&
        parsed.protocol === "http:"
      ) {
        return toProxiedMediaPath(parsed.pathname, parsed.search);
      }

      return parsed.toString();
    } catch {
      return toProxiedMediaPath(trimmed);
    }
  }

  const cleanPath = trimmed.replace(/^\/+/, "");
  if (cleanPath.startsWith("images/")) {
    return `/${cleanPath}`;
  }

  return toProxiedMediaPath(cleanPath);
}

function resolveAvatarSrc(raw?: string | null): string {
  if (!raw || !raw.trim()) return "";
  return resolveMediaUrl(raw);
}

export default function UserAvatar({
  size,
  urlPath,
}: {
  size: number;
  urlPath?: string;
}) {
  const user = useAuthStore((s) => s.user);
  const [failed, setFailed] = useState(false);

  const src = resolveAvatarSrc(user?.imgUrl);
  const px = size * 4;

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!user) return null;

  const content =
    !src || failed ? (
      <div
        style={{ width: px, height: px }}
        className="flex shrink-0 items-center justify-center rounded-full border border-zinc-700/60 bg-zinc-800 text-xs font-medium text-zinc-200"
      >
        {(user.userName || user.email || "U").slice(0, 1).toUpperCase()}
      </div>
    ) : (
      <img
        key={src}
        src={src}
        alt={user.userName || user.email || "User avatar"}
        width={px}
        height={px}
        style={{ width: px, height: px }}
        className="shrink-0 rounded-full object-cover"
        onError={() => setFailed(true)}
      />
    );

  if (!urlPath) return content;

  return <Link href={urlPath}>{content}</Link>;
}