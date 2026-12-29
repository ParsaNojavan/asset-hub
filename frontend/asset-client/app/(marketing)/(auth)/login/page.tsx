"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  Sparkles,
} from "lucide-react";
import { useAuthStore } from "@/app/stores/auth-store";

function extractToken(payload: Record<string, unknown>): string | null {
  const candidates = [
    payload.accessToken,
    payload.token,
    (payload.data as Record<string, unknown> | undefined)?.accessToken,
    (payload.data as Record<string, unknown> | undefined)?.token,
  ];
  for (const val of candidates) {
    if (typeof val === "string" && val.length > 0) return val;
  }
  return null;
}

function persistAuthToken(token: string | null) {
  if (!token || typeof window === "undefined") return;
  localStorage.setItem("accessToken", token);
  const isHttps = window.location.protocol === "https:";
  document.cookie = `accessToken=${encodeURIComponent(token)}; Path=/; SameSite=Lax; Max-Age=86400${isHttps ? "; Secure" : ""}`;
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuthStore();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Login failed");
        return;
      }

      const token = extractToken(data);
      persistAuthToken(token);

      const user = data.user ?? data.data?.user ?? null;
      if (user) {
        setUser(user);
      }

      toast.success("Login successful!");

      setTimeout(() => {
        window.location.replace("/dashboard");
      }, 600);
    } catch {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-x-hidden bg-zinc-950 px-6 py-20 text-zinc-100">
      {/* Ambient Background Glow & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a2e_1px,transparent_1px),linear-gradient(to_bottom,#27272a2e_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-[760px] rounded-full bg-emerald-500/15 blur-[140px]" />

      {/* LOGIN CARD */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-8 sm:p-10 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-[80px]" />

        <div className="relative">
          {/* Header */}
          <div className="text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-400">
              <Sparkles size={13} />
              <span>Welcome Back</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white">
              Sign in to <span className="text-emerald-500">AssetHub</span>
            </h1>

            <p className="mt-2.5 text-sm text-zinc-400">
              Access your workspace, files, and shared assets.
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {/* Email */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                <span>Email Address</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="johndoe@example.com"
                required
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition hover:border-zinc-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                <span>Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 py-3 pl-4 pr-11 text-sm text-zinc-100 placeholder:text-zinc-600 transition hover:border-zinc-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-zinc-500 transition hover:text-zinc-300"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-medium text-white transition duration-200 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-600/40"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin text-white" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight
                    size={16}
                    className="text-white transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <p className="mt-6 text-center text-sm text-zinc-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-emerald-400 transition hover:text-emerald-300 hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}