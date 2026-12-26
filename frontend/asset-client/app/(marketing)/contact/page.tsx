"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  Mail,
  MessageSquare,
  Send,
  User,
  Sparkles,
  Clock,
  Building2,
  Loader2,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Something went wrong");
        return;
      }

      toast.success("Message received (Mock Mode)");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-x-hidden bg-zinc-950 text-zinc-100">
      {/* Ambient Background Glow & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a2e_1px,transparent_1px),linear-gradient(to_bottom,#27272a2e_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-[780px] rounded-full bg-emerald-500/15 blur-[140px]" />

      <section className="relative mx-auto max-w-6xl px-6 py-24">
        {/* HEADER */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
            <Sparkles size={13} />
            <span>Get in Touch</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Contact <span className="text-emerald-500">Us</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Have a question, feedback, or need help with AssetHub? Send us a
            message and we’ll get back to you shortly.
          </p>
        </div>

        {/* CONTENT GRID */}
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-12 items-start">
          {/* LEFT COLUMN: Quick Contact Info */}
          <div className="space-y-4 md:col-span-5">
            {/* Direct Email Card */}
            <a
              href="mailto:parsa.nojavan85@gmail.com"
              className="group flex items-start gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 backdrop-blur-sm transition duration-300 hover:border-emerald-500/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition group-hover:scale-105">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  Direct Email
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  parsa.nojavan85@gmail.com
                </p>
              </div>
            </a>

            {/* Organization Card */}
            <a
              href="https://github.com/Nojavan-Enterprises"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 backdrop-blur-sm transition duration-300 hover:border-emerald-500/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition group-hover:scale-105">
                <Building2 size={20} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  NOJAVAN Enterprises
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  github.com/Nojavan-Enterprises
                </p>
              </div>
            </a>

            {/* Response Time Card */}
            <div className="flex items-start gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 backdrop-blur-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                <Clock size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    Fast Response
                  </h3>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  We usually respond within 24 hours on business days.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Contact Form */}
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-7 sm:p-10 shadow-2xl shadow-black/50 backdrop-blur-xl md:col-span-7">
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-[80px]" />

            <form className="relative space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <span>Your Name</span>
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 hover:border-zinc-700"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  placeholder="johndoe@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 hover:border-zinc-700"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <span>Message</span>
                </label>
                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 hover:border-zinc-700"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition duration-200 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-600/40 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-white" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}