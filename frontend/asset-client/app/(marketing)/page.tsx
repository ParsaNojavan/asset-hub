import { Metadata } from "next";
import Link from "next/link";
import PricingCard from "../components/pricing-card";
import FeatureCard from "../components/feature-card";
import {
  Folder,
  FileText,
  Share2,
  LayoutDashboard,
  Terminal,
  ShieldCheck,
  UploadCloud,
  ArrowRight,
  Sparkles,
  Lock,
  Zap,
  Globe,
  Link2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Share,
  Settings,
  Users,
  Briefcase,
  Upload,
  X,
  User,
  FolderPlus,
  UserPlus,
  Moon,
  Sun,
  FileSpreadsheet,
  FileImage,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AssetHub | Organize Your Files Smarter",
  description:
    "Modern platform for managing, hosting, and sharing files and folders securely.",
};

function AssetHubLogo3D({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient
          id="ah-body-grad"
          x1="100"
          y1="22"
          x2="100"
          y2="160"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#047857" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient
          id="ah-top-face"
          x1="75"
          y1="24"
          x2="125"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient
          id="ah-side-face"
          x1="28"
          y1="111"
          x2="53"
          y2="153"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#064e3b" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient
          id="ah-stroke-grad"
          x1="100"
          y1="20"
          x2="100"
          y2="160"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#d1fae5" />
          <stop offset="100%" stopColor="#6ee7b7" />
        </linearGradient>
        <filter id="ah-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="4"
            floodColor="#10b981"
            floodOpacity="0.65"
          />
        </filter>
      </defs>

      <g filter="url(#ah-glow)" strokeLinejoin="round" strokeLinecap="round">
        {/* Main Isometric Body Fill */}
        <path
          d="M100 24 L125 38 V62 L144 73 V95 L172 111 V139 L147 153 L120 137 L100 149 L80 137 L53 153 L28 139 V111 L56 95 V73 L75 62 V38 Z"
          fill="url(#ah-body-grad)"
        />

        {/* Top Cube Diamond Face */}
        <polygon
          points="100,24 125,38 100,52 75,38"
          fill="url(#ah-top-face)"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="3.2"
        />

        {/* Left & Right Foot Vertical Faces */}
        <polygon
          points="28,111 53,125 53,153 28,139"
          fill="url(#ah-side-face)"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="3"
        />
        <polygon
          points="172,111 147,125 147,153 172,139"
          fill="url(#ah-side-face)"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="3"
        />

        {/* Outer Isometric Contour */}
        <path
          d="M75 38 V62 L56 73 V95 L28 111 V139 L53 153 L80 137 L100 149 L120 137 L147 153 L172 139 V111 L144 95 V73 L125 62 V38"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="3.4"
        />

        {/* Inner Isometric Structural Edges */}
        <path
          d="M100 52 V82 M53 125 L80 109 M147 125 L120 109"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="3"
        />

        {/* Central Overlapping Triangle (A-Frame) */}
        <path
          d="M88 74 L100 82 L112 74 M95 79 L76 116 M105 79 L124 116 M71 108 H129 M80 108 V118 M120 108 V118"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="3.2"
        />

        {/* Left Foot Vent Bars */}
        <path
          d="M35 123 L46 129.5 M35 132 L46 138.5"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.8"
        />

        {/* Right Foot Vent Bars */}
        <path
          d="M165 123 L154 129.5 M165 132 L154 138.5"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.8"
        />

        {/* Left Circuit Trace + Nodes */}
        <path
          d="M87 62 L75 84 L62 104 L54 111"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="88"
          cy="60"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="74"
          cy="85"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="53"
          cy="112"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />

        {/* Right Circuit Trace + Nodes */}
        <path
          d="M113 62 L125 84 L138 104 L146 111"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="112"
          cy="60"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="126"
          cy="85"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="147"
          cy="112"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />

        {/* Bottom Circuit Trace + Nodes */}
        <path
          d="M66 132 L80 124 H120 L134 132"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="65"
          cy="133"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="100"
          cy="124"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="135"
          cy="133"
          r="4.2"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />

        {/* Outer Corner Accent Nodes */}
        <circle
          cx="56"
          cy="73"
          r="4.5"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="144"
          cy="73"
          r="4.5"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
        <circle
          cx="100"
          cy="149"
          r="4.5"
          fill="#064e3b"
          stroke="url(#ah-stroke-grad)"
          strokeWidth="2.4"
        />
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-zinc-950 text-zinc-100">
      {/* Custom Minimal Animations (No external library needed) */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px) rotate(var(--tw-rotate, 0deg));
          }
          50% {
            transform: translateY(-7px) rotate(var(--tw-rotate, 0deg));
          }
        }
        @keyframes floatSubtle {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        @keyframes progressLoop {
          0% {
            width: 18%;
          }
          55% {
            width: 78%;
          }
          80% {
            width: 78%;
          }
          100% {
            width: 18%;
          }
        }
        .animate-float-1 {
          animation: floatSubtle 4.2s ease-in-out infinite;
        }
        .animate-float-2 {
          animation: floatSubtle 4.8s ease-in-out 0.8s infinite;
        }
        .animate-float-3 {
          animation: floatSubtle 5.2s ease-in-out 1.4s infinite;
        }
        .animate-float-4 {
          animation: floatSubtle 4.5s ease-in-out 0.4s infinite;
        }
        .animate-progress {
          animation: progressLoop 4s ease-in-out infinite;
        }
      `}</style>

      {/* Ambient Background Glow & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a2e_1px,transparent_1px),linear-gradient(to_bottom,#27272a2e_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[520px] w-[820px] rounded-full bg-emerald-500/15 blur-[140px]" />

      {/* HERO */}
      <section className="relative mx-auto max-w-6xl px-6 pt-24 pb-24 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>Instant Cloud Sync & File Management</span>
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Upload, Organize & Share
          <span className="mt-2 block text-emerald-500">
            Your Files Smarter
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
          AssetHub connects your phone, desktop, and team in one secure cloud
          workspace. Upload files in seconds and access them anywhere.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/register"
            className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            Get Started Free
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="#features"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 px-7 py-3.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
          >
            Explore Features
          </Link>
        </div>

        {/* HERO APP WINDOW MOCKUP (FILES.IR STYLE WITH EMERALD THEME) */}
        <div className="relative mx-auto mt-20 max-w-4xl pt-6">
          {/* Floating 3D-Style Emerald Folder peeking from top-right */}
          <div className="animate-float-1 pointer-events-none absolute -top-6 right-8 z-0 hidden sm:block md:right-14">
            <div className="relative h-24 w-28 rotate-6">
              {/* Folder Back */}
              <div className="absolute inset-0 rounded-2xl bg-emerald-700 shadow-lg" />
              {/* Paper Sheets inside */}
              <div className="absolute inset-x-3 -top-2 h-16 -rotate-3 rounded-lg bg-zinc-200 shadow-sm" />
              <div className="absolute inset-x-3 -top-1 h-16 rotate-2 rounded-lg bg-white shadow-sm">
                <div className="mt-3 mx-3 h-1 w-10 rounded-full bg-zinc-200" />
                <div className="mt-1.5 mx-3 h-1 w-14 rounded-full bg-zinc-200" />
              </div>
              {/* Folder Front */}
              <div className="absolute inset-x-0 bottom-0 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-xl shadow-emerald-500/30" />
            </div>
          </div>

          {/* Main macOS Window Container */}
          <div className="relative z-10 overflow-visible rounded-3xl border border-zinc-800/90 bg-zinc-900/80 shadow-2xl shadow-black/70 backdrop-blur-xl">
            {/* Soft Glow on top edge under the floating folder */}
            <div className="pointer-events-none absolute -top-1 right-12 h-8 w-36 rounded-full bg-emerald-400/25 blur-xl hidden sm:block" />

            {/* Window Top Bar */}
            <div className="flex items-center justify-between rounded-t-3xl border-b border-zinc-800/80 bg-zinc-900/90 px-5 py-3.5">
              <div className="flex items-center gap-4">
                {/* Traffic Lights */}
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/90" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/90" />
                </div>
                {/* Nav Arrows */}
                <div className="hidden sm:flex items-center gap-2 text-zinc-600">
                  <ChevronLeft size={16} />
                  <ChevronRight size={16} />
                </div>
              </div>

              {/* Right Window Icons */}
              <div className="flex items-center gap-3 text-zinc-500">
                <Share size={15} />
                <Plus size={16} />
              </div>
            </div>

            {/* Window Inner Body */}
            <div className="rounded-b-3xl bg-zinc-950/95 p-5 sm:p-7 md:p-8">
              {/* Inner App Header */}
              <div className="mb-7 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <AssetHubLogo3D className="h-9 w-9 shrink-0 drop-shadow-[0_0_10px_rgba(16,185,129,0.45)]" />
                  <span className="text-base font-bold tracking-tight text-white">
                    Asset<span className="text-emerald-500">Hub</span>
                  </span>
                </div>

                {/* Right Skeleton + Avatar */}
                <div className="flex items-center gap-3">
                  <div className="hidden sm:block h-2.5 w-16 rounded-full bg-zinc-800" />
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <User size={16} />
                  </div>
                </div>
              </div>

              {/* Inner Grid: Sidebar + Dashed Dropzone */}
              <div className="grid gap-6 md:grid-cols-12">
                {/* Left Sidebar Skeleton */}
                <div className="hidden md:flex md:col-span-3 flex-col gap-5 pt-3 pr-2">
                  {[
                    { w: "w-24" },
                    { w: "w-20" },
                    { w: "w-14" },
                    { w: "w-24" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="h-5 w-5 rounded-full bg-zinc-800/90 shrink-0" />
                      <span
                        className={`h-2.5 ${item.w} rounded-full bg-zinc-800/80`}
                      />
                    </div>
                  ))}
                </div>

                {/* Right Dashed Dropzone */}
                <div className="relative md:col-span-9 flex min-h-[250px] sm:min-h-[280px] items-center justify-center rounded-2xl border-2 border-dashed border-zinc-800 bg-zinc-900/20 p-6">
                  {/* Center Folder Icon */}
                  <div className="flex flex-col items-center justify-center text-zinc-700">
                    <Folder
                      size={74}
                      strokeWidth={1.5}
                      className="fill-zinc-800/70 text-zinc-700 transition duration-500 hover:scale-105 hover:text-emerald-500/60"
                    />
                  </div>

                  {/* Floating Badge 1: Easy Management (Top Center-Left) */}
                  <div className="animate-float-1 absolute -top-9 left-1/4 hidden sm:block">
                    <div className="flex -rotate-6 items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/95 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-xl shadow-black/60 backdrop-blur-md">
                      <Settings size={14} className="text-amber-400" />
                      <span>Easy Management</span>
                    </div>
                  </div>

                  {/* Floating Badge 2: File Sharing (Top Left on border) */}
                  <div className="animate-float-2 absolute top-4 left-3 sm:top-3 sm:left-4">
                    <div className="flex rotate-2 items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/95 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-xl shadow-black/60 backdrop-blur-md">
                      <Users size={14} className="text-emerald-400" />
                      <span>File Sharing</span>
                    </div>
                  </div>

                  {/* Floating Badge 3: Chunked Upload (Top Right on border) */}
                  <div className="animate-float-3 absolute -top-3 right-3 sm:right-16">
                    <div className="flex -rotate-6 items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/95 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-xl shadow-black/60 backdrop-blur-md">
                      <Upload size={14} className="text-emerald-400" />
                      <span>Chunked Upload</span>
                    </div>
                  </div>

                  {/* Floating Badge 4: Workspace (Bottom Left-Center) */}
                  <div className="animate-float-4 absolute bottom-5 left-10 sm:bottom-6 sm:left-24">
                    <div className="flex -rotate-3 items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/95 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-xl shadow-black/60 backdrop-blur-md">
                      <Briefcase size={14} className="text-emerald-400" />
                      <span>Workspace</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Upload Progress Card (Bottom-Left Overlapping) */}
            <div className="animate-float-2 absolute -bottom-7 -left-2 z-20 w-56 sm:w-64 sm:-left-6 -rotate-2 rounded-2xl border border-zinc-700/80 bg-zinc-900/95 p-3 text-left shadow-2xl shadow-black/80 backdrop-blur-xl">
              <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold text-zinc-300">
                <span className="font-mono text-emerald-400">42%</span>
                <X size={12} className="text-zinc-500" />
              </div>

              <div className="flex items-center gap-3">
                {/* Mini File Icon */}
                <div className="relative flex h-10 w-8 shrink-0 items-end justify-center rounded-md border border-zinc-700 bg-zinc-950 pb-1">
                  <span className="rounded bg-emerald-500 px-1 py-0.5 text-[7px] font-bold text-zinc-950">
                    .TXT
                  </span>
                </div>

                {/* Skeleton lines + Animated Progress Bar */}
                <div className="flex-1 space-y-2">
                  <div className="h-2 w-24 rounded-full bg-zinc-700" />
                  <div className="h-1.5 w-16 rounded-full bg-zinc-800" />
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div className="animate-progress h-full rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK HIGHLIGHTS STRIP */}
      <section className="border-y border-zinc-900 bg-zinc-900/30">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
          {[
            { icon: Zap, title: "High Speed", desc: "Fast upload & download" },
            {
              icon: Lock,
              title: "Access Control",
              desc: "Private or shared links",
            },
            {
              icon: Globe,
              title: "Access Anywhere",
              desc: "Synced across devices",
            },
            { icon: Terminal, title: "API Ready", desc: "Built for developers" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex items-center gap-3 transition"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-emerald-500 transition duration-300 group-hover:border-emerald-500/40 group-hover:scale-105">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-100">
                    {item.title}
                  </p>
                  <p className="text-xs text-zinc-500">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURES - BENTO GRID */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-500">
            <Sparkles size={13} />
            Capabilities
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Everything You Need to Manage Assets
          </h2>
          <p className="mt-4 text-zinc-400">
            Designed for speed, security, and effortless collaboration across
            your personal and team projects.
          </p>
        </div>

        <div className="space-y-6">
          {/* TOP ROW: 3 BENTO CARDS */}
          <div className="grid gap-6 md:grid-cols-3">
            {/* CARD 1: Simple Cloud File Management */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-7 transition duration-300 hover:border-emerald-500/30">
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  Simple Cloud File Management
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Drag, drop, and organize your files in seconds without extra
                  complexity. Upload and share effortlessly.
                </p>
              </div>

              {/* Visual: Mini Dropzone + Floating File Badges */}
              <div className="relative mt-8 flex items-center justify-center pt-4">
                {/* Floating Left File Badge */}
                <div className="animate-float-2 absolute left-1 top-10 z-10 -rotate-12 rounded-xl border border-zinc-700/80 bg-zinc-950 px-2.5 py-2 shadow-xl">
                  <FileImage size={18} className="text-emerald-400" />
                  <span className="mt-1 block text-[8px] font-bold text-zinc-400">
                    .PNG
                  </span>
                </div>

                {/* Floating Right File Badge */}
                <div className="animate-float-3 absolute right-1 top-12 z-10 rotate-12 rounded-xl border border-emerald-500/30 bg-zinc-950 px-2.5 py-2 shadow-xl">
                  <FileSpreadsheet size={18} className="text-emerald-400" />
                  <span className="mt-1 block text-[8px] font-bold text-emerald-400">
                    .CSV
                  </span>
                </div>

                {/* Inner Dashed Box */}
                <div className="w-full max-w-[230px] rounded-2xl border border-dashed border-zinc-700/90 bg-zinc-950/90 p-5 text-center transition duration-300 group-hover:border-emerald-500/40">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900 text-zinc-400 transition group-hover:scale-105 group-hover:text-emerald-400">
                    <FolderPlus size={24} />
                  </div>
                  <div className="mt-4 rounded-xl bg-emerald-500 py-2 text-xs font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20">
                    Upload Files
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 2: High Security Cloud Storage */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-7 transition duration-300 hover:border-emerald-500/30">
              {/* Visual: Glowing Lock + Binary Code */}
              <div className="relative flex h-44 items-center justify-center">
                {/* Binary Matrix Accents */}
                <div className="pointer-events-none absolute top-3 right-5 font-mono text-[10px] leading-tight text-zinc-700">
                  100
                  <br />
                  1010
                  <br />
                  01
                </div>
                <div className="pointer-events-none absolute bottom-4 left-5 font-mono text-[10px] leading-tight text-zinc-700">
                  100
                  <br />
                  1010
                  <br />
                  01
                </div>

                {/* Floating Mini Security Icons */}
                <div className="animate-float-1 absolute top-4 left-8 rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-500">
                  <FileText size={13} />
                </div>
                <div className="animate-float-4 absolute bottom-5 right-8 rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-emerald-500/70">
                  <ShieldCheck size={13} />
                </div>

                {/* Concentric Glow Circles + Lock */}
                <div className="relative flex items-center justify-center">
                  <div className="h-32 w-32 rounded-full border border-zinc-800/80 bg-zinc-950/40" />
                  <div className="absolute h-24 w-24 rounded-full border border-emerald-500/20 bg-emerald-500/5" />
                  <div className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-zinc-950 shadow-[0_0_30px_rgba(16,185,129,0.55)] transition duration-300 group-hover:scale-110">
                    <Lock size={22} strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-semibold text-zinc-100">
                  High-Security Cloud Storage
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  We take security seriously. Your files are protected with
                  modern encryption and fine-grained access control.
                </p>
              </div>
            </div>

            {/* CARD 3: Customizable Dashboard Experience */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-7 transition duration-300 hover:border-emerald-500/30">
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  Customizable Experience
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Tailor your workspace to your workflow—from folder views and
                  permissions to clean dark/light controls.
                </p>
              </div>

              {/* Visual: Mini Dashboard + Floating Theme Toggle */}
              <div className="relative mt-8 pt-6">
                {/* Floating Theme/Control Pill */}
                <div className="animate-float-1 absolute -top-1 right-4 z-10 flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-950/95 px-3 py-1.5 text-[10px] font-medium text-zinc-300 shadow-xl">
                  <Sun size={12} className="text-zinc-500" />
                  <div className="h-3.5 w-7 rounded-full bg-emerald-500/20 p-0.5 border border-emerald-500/40 flex justify-end">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <Moon size={12} className="text-emerald-400" />
                </div>

                {/* Mini App Window */}
                <div className="rounded-t-2xl border border-b-0 border-zinc-800 bg-zinc-950 p-3.5 shadow-xl">
                  <div className="mb-3 flex items-center justify-between border-b border-zinc-900 pb-2">
                    <span className="text-[10px] font-bold text-zinc-200">
                      Asset<span className="text-emerald-500">Hub</span>
                    </span>
                    <div className="h-2 w-12 rounded-full bg-zinc-800" />
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    <div className="col-span-1 space-y-2 pr-1">
                      <div className="h-1.5 w-full rounded-full bg-emerald-500/40" />
                      <div className="h-1.5 w-3/4 rounded-full bg-zinc-800" />
                      <div className="h-1.5 w-5/6 rounded-full bg-zinc-800" />
                    </div>
                    <div className="col-span-3 grid grid-cols-3 gap-2">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div
                          key={i}
                          className="h-8 rounded-lg border border-zinc-800/80 bg-zinc-900/70 transition group-hover:border-zinc-700"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM ROW: 2 WIDE BENTO CARDS */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* CARD 4: Team Management & File Sharing */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-7 transition duration-300 hover:border-emerald-500/30">
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  Team Management & File Sharing
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400">
                  Share folders and assets securely with your team. Assign clear
                  permissions and collaborate in a structured workspace.
                </p>
              </div>

              {/* Visual: Invite People Mini Modal */}
              <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-5 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-200">
                    <UserPlus size={14} className="text-emerald-400" />
                    Invite People
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-400">
                    3 Members
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="sm:col-span-2 flex items-center rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-2.5 text-xs text-zinc-500">
                    teammate@assethub.app
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-2.5 text-xs text-zinc-400">
                    <span>Editor</span>
                    <ChevronRight size={12} className="rotate-90" />
                  </div>
                </div>

                <div className="mt-3 flex justify-end">
                  <div className="rounded-xl bg-emerald-500 px-5 py-2 text-xs font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition group-hover:bg-emerald-400">
                    Share Access
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 5: Scale Storage & Developer API */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-7 transition duration-300 hover:border-emerald-500/30">
              {/* Visual: Tilted Storage Card + Plan Pills */}
              <div className="relative flex min-h-[170px] items-center justify-between gap-4 py-2">
                {/* Tilted Storage Plan Card */}
                <div className="animate-float-2 w-48 -rotate-3 rounded-2xl border border-zinc-700/80 bg-zinc-950 p-4 text-center shadow-2xl">
                  <p className="text-lg font-bold text-white">100 GB</p>
                  <p className="mt-0.5 text-[11px] text-zinc-500">
                    Scalable Cloud Space
                  </p>
                  <div className="mt-3 rounded-lg bg-zinc-100 py-1.5 text-[11px] font-semibold text-zinc-950">
                    Upgrade Plan
                  </div>
                </div>

                {/* Floating Plan & API Pills */}
                <div className="flex flex-col items-end gap-2.5">
                  <span className="rotate-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1.5 text-xs font-medium text-emerald-400 shadow-lg">
                    Starter Plan
                  </span>
                  <span className="-rotate-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-zinc-300 shadow-lg">
                    Business Plans
                  </span>
                  <span className="rotate-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-zinc-400 shadow-lg">
                    Developer API
                  </span>
                  <span className="-rotate-3 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-zinc-500 shadow-lg">
                    Enterprise
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-semibold text-zinc-100">
                  Scale Storage As You Grow
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Need more space or API integrations? Upgrade your cloud
                  storage anytime with flexible plans built for individuals and
                  large teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS (WITH MINIMAL MICRO-ANIMATIONS) */}
      <section className="border-t border-zinc-900 bg-zinc-900/20">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500">
              Workflow
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              From Device to Cloud in Seconds
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Step 1 */}
            <div className="group rounded-2xl border border-zinc-800/80 bg-zinc-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-sm font-bold text-emerald-400">
                  01
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-emerald-400 transition group-hover:scale-110">
                  <UploadCloud size={18} />
                </div>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-zinc-100">
                Drop or Tap to Upload
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Select files from your phone or drag and drop them from your
                desktop straight into your workspace.
              </p>
            </div>

            {/* Step 2 */}
            <div className="group rounded-2xl border border-zinc-800/80 bg-zinc-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-sm font-bold text-emerald-400">
                  02
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-emerald-400 transition group-hover:scale-110">
                  <Folder size={18} />
                </div>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-zinc-100">
                Organize Effortlessly
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Structure projects with clean nested folders and keep every
                digital asset easy to find.
              </p>
            </div>

            {/* Step 3 */}
            <div className="group rounded-2xl border border-zinc-800/80 bg-zinc-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-sm font-bold text-emerald-400">
                  03
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-emerald-400 transition group-hover:scale-110">
                  <Link2 size={18} />
                </div>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-zinc-100">
                Share With Control
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Share files with teammates or generate clean links with full
                visibility and access control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="mx-auto max-w-6xl px-6 py-24 border-t border-zinc-900"
      >
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500">
            Pricing
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-zinc-400">
            Start for free while we are in early stage. More plans will be
            available soon.
          </p>
        </div>

        <div className="mx-auto max-w-md">
          <PricingCard
            title="Free"
            price={0}
            description="Free while we are in early stage"
            features={[
              "File & Folder Management",
              "Share With Users",
              "Dashboard Access",
              "Developer API Access",
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-zinc-900/60 px-6 py-16 text-center md:px-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[100px]" />

          <h2 className="relative text-3xl font-bold tracking-tight md:text-4xl">
            Start Managing Your Assets Today
          </h2>

          <p className="relative mx-auto mt-4 max-w-xl text-zinc-400">
            Create your free account and organize files, folders, and shared
            assets in one fast, secure platform.
          </p>

          <div className="relative mt-8 flex justify-center gap-4">
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              Create Free Account
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}