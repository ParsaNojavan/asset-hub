// Centralized environment configuration for AssetHub Frontend
// Server-side (SSR & Route Handlers) uses API_BASE_URL (e.g. http://gateway:8080 inside Docker)
// Client-side (browser) uses NEXT_PUBLIC_* variables or relative /api/... paths

export const API_BASE_URL = (
  process.env.API_BASE_URL ||
  process.env.GATEWAY_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5139"
).replace(/\/$/, "");

export const STORAGE_PUBLIC_URL = (
  process.env.NEXT_PUBLIC_STORAGE_URL ||
  process.env.STORAGE_PUBLIC_URL ||
  "http://localhost:5027"
).replace(/\/$/, "");

export const API_PREVIEW_BASE_URL = (
  process.env.API_PREVIEW_URL ||
  API_BASE_URL
).replace(/\/$/, "");

export const apiUrl = (path: string): string =>
  `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const storageAssetUrl = (path?: string | null): string => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${STORAGE_PUBLIC_URL}/${path.replace(/^\/+/, "")}`;
};
