import Link from "next/link";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import UserAvatar from "./user-avatar";
import {
  ChevronDown,
  Sparkles,
  CreditCard,
  ArrowRight,
  LayoutDashboard,
} from "lucide-react";

export default async function Navbar() {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  let user: null | { id: string; username: string; avatar?: string } = null;

  if (token) {
    try {
      const decoded: any = jwt.decode(token);

      if (decoded && decoded.exp * 1000 > Date.now()) {
        user = {
          id: decoded.sub,
          username: decoded.username,
          avatar: decoded.avatar || null,
        };
      }
    } catch { }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/70 bg-zinc-950/75 backdrop-blur-xl">
      {/* Subtle Top Emerald Glow Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Left: Logo + Navigation */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <img
                src="/logo.png"
                alt="AssetHub Logo"
                className="relative h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="flex items-center">
              Asset<span className="text-emerald-500">Hub</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-zinc-400">
            {/* Home Dropdown */}
            <div className="relative group">
              <Link
                href="/"
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 transition-colors hover:bg-zinc-900/80 hover:text-zinc-100"
              >
                <span>Home</span>
                <ChevronDown
                  size={14}
                  className="text-zinc-500 transition-transform duration-200 group-hover:rotate-180 group-hover:text-emerald-400"
                />
              </Link>

              {/* Dropdown Bridge (pt-2 prevents hover loss) */}
              <div className="invisible absolute left-0 top-full pt-2 opacity-0 translate-y-1 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
                <div className="w-52 overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-950/95 p-1.5 shadow-2xl shadow-black/70 backdrop-blur-xl">
                  <Link
                    href="/#features"
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
                  >
                    <div>
                      <p className="text-xs font-medium text-zinc-200">
                        Features
                      </p>
                      <p className="text-[10px] text-zinc-500">
                        Explore capabilities
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/#pricing"
                    className="mt-0.5 flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
                  >
                    <div>
                      <p className="text-xs font-medium text-zinc-200">
                        Pricing
                      </p>
                      <p className="text-[10px] text-zinc-500">
                        Simple & transparent
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="rounded-lg px-3 py-2 transition-colors hover:bg-zinc-900/80 hover:text-zinc-100"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="rounded-lg px-3 py-2 transition-colors hover:bg-zinc-900/80 hover:text-zinc-100"
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Right: Auth Actions or User Avatar */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-400 transition hover:bg-zinc-900 hover:text-zinc-100"
              >
                Sign in
              </Link>

              <Link
                href="/register"
                className="group inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-md shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                <span>Get Started</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-emerald-500/40 hover:text-white"
              >
                <span>Dashboard</span>
              </Link>
              <UserAvatar size={12} urlPath="/dashboard" />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}