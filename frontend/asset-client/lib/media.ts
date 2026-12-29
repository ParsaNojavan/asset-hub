import { STORAGE_PUBLIC_URL } from "@/lib/config";

const INTERNAL_STORAGE_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "87.107.146.64",
  "asset-hub.ir",
  "www.asset-hub.ir",
  "storage-service",
  "assethub-storage",
]);

function toProxiedMediaPath(pathname: string, search = ""): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const normalized = clean.replace(/^\/api\/media(\/api\/media)+/, "/api/media");
  const basePath = normalized.startsWith("/api/media/")
    ? normalized
    : `/api/media${normalized}`;
  return `${basePath}${search}`;
}

export function resolveMediaSrc(
  raw?: string | null,
  options?: { fallback?: string; preferProxy?: boolean }
): string {
  const fallback = options?.fallback ?? "";
  const preferProxy = options?.preferProxy ?? true;

  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;

  if (trimmed.startsWith("data:") || trimmed.startsWith("blob:")) {
    return trimmed;
  }

  if (trimmed.startsWith("/api/media/")) {
    return toProxiedMediaPath(trimmed);
  }

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const isStorageOrigin =
        parsed.port === "5027" ||
        parsed.port === "8080" ||
        INTERNAL_STORAGE_HOSTS.has(parsed.hostname);

      if (isStorageOrigin && preferProxy) {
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
      return preferProxy ? toProxiedMediaPath(trimmed) : fallback;
    }
  }

  const cleanPath = trimmed.replace(/^\/+/, "");

  // دارایی‌های استاتیکِ خود فرانت‌اند در public/
  if (
    cleanPath.startsWith("images/") ||
    cleanPath.startsWith("icons/") ||
    cleanPath.startsWith("covers/")
  ) {
    return `/${cleanPath}`;
  }

  if (preferProxy) {
    return toProxiedMediaPath(cleanPath);
  }

  const base = (STORAGE_PUBLIC_URL || "").replace(/\/+$/, "");
  return base ? `${base}/${cleanPath}` : toProxiedMediaPath(cleanPath);
}

export function normalizeStoredMediaUrl(raw?: string | null): string {
  if (!raw) return "";
  const resolved = resolveMediaSrc(raw, { preferProxy: true });
  return resolved;
}