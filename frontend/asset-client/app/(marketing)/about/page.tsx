import { Metadata } from "next";
import {
  ShieldCheck,
  FolderKanban,
  Share2,
  Mail,
  Sparkles,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About | AssetHub",
  description: "About AssetHub platform and NOJAVAN Enterprises",
};

function NojavanLogoSVG({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NOJAVAN"
    >
      <g
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      >
        {/* N */}
        <path d="M12 52V12L46 52V12" />
        {/* O */}
        <circle cx="88" cy="32" r="20" />
        {/* J */}
        <path d="M144 12V40C144 48.5 138 54 129 54H124" />
        {/* A (Chevron) */}
        <path d="M168 52L188 12L208 52" />
        {/* V */}
        <path d="M222 12L242 52L262 12" />
        {/* A (Chevron) */}
        <path d="M276 52L296 12L316 52" />
        {/* N */}
        <path d="M338 52V12L372 52V12" />
      </g>
    </svg>
  );
}

export default function AboutPage() {
  return (
    <main className="relative overflow-x-hidden bg-zinc-950 text-zinc-100">
      {/* Ambient Background Glow & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a2e_1px,transparent_1px),linear-gradient(to_bottom,#27272a2e_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-[780px] rounded-full bg-emerald-500/15 blur-[140px]" />

      <section className="relative mx-auto max-w-6xl px-6 py-24">
        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
            <Sparkles size={13} />
            <span>About the Platform</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            About <span className="text-emerald-500">AssetHub</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
            AssetHub is a modern platform for organizing, managing, and sharing
            digital assets. Built for developers, teams, and businesses that
            want full control over their files and data.
          </p>
        </div>

        {/* CORE PILLARS */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: FolderKanban,
              title: "Smart Organization",
              desc: "Organize your assets into clean folders and nested structures that scale effortlessly with your projects.",
            },
            {
              icon: Share2,
              title: "Easy Sharing",
              desc: "Share assets with teammates or clients instantly with clear visibility and secure access controls.",
            },
            {
              icon: ShieldCheck,
              title: "Security First",
              desc: "Built with security at its core using modern authentication, encrypted transfers, and protected storage.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition duration-300 group-hover:scale-105 group-hover:bg-emerald-500/15">
                  <Icon size={24} />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* NOJAVAN ENTERPRISES SECTION */}
        <div className="mt-28">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-500">
              <Building2 size={14} />
              Organization
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              Driven by{" "}
              <span className="text-emerald-500">NOJAVAN Enterprises</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-8 sm:p-12 text-center backdrop-blur-md shadow-2xl shadow-black/50">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[90px]" />

            <div className="relative flex flex-col items-center">
              {/* Direct SVG Logo (No box) */}
              <NojavanLogoSVG className="mb-4 h-10 sm:h-11 w-auto text-white" />

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                NOJAVAN Enterprises
              </span>

              <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-400">
                AssetHub is currently being developed and driven forward by{" "}
                <span className="font-medium text-zinc-200">
                  NOJAVAN Enterprises
                </span>
                , building modern software products, cloud platforms, and
                scalable systems. Founded by{" "}
                <span className="inline-flex items-center gap-1.5 align-middle rounded-full border border-zinc-800 bg-zinc-950/90 py-0.5 pl-1 pr-2.5 text-zinc-100 font-medium">
                  <img
                    src="/profile.jpg"
                    alt="Parsa Nojavan"
                    className="h-5 w-5 rounded-full object-cover border border-emerald-500/50"
                  />
                  <span>Parsa Nojavan</span>
                </span>
                , a Computer Engineering student at Sahand University of
                Technology and backend developer passionate about clean APIs and
                modern applications.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="mailto:support.nojavan@gmail.com"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600"
                >
                  <Mail size={16} className="text-white" />
                  <span>Email Us</span>
                </a>

                <a
                  href="https://github.com/Nojavan-Enterprises"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}