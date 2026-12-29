export default function Loading() {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden px-4 py-10 sm:px-6 md:px-10 animate-pulse">
      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        {/* PAGE HEADER SKELETON */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="h-8 w-28 rounded-lg bg-zinc-800/80" />
            <div className="h-4 w-72 max-w-full rounded bg-zinc-800/60" />
          </div>
        </div>

        {/* MOBILE CARDS SKELETON (< md) */}
        <div className="space-y-4 md:hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-4 shadow-lg shadow-black/20 backdrop-blur-sm"
            >
              {/* File Info */}
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 shrink-0 rounded-xl border border-zinc-700/40 bg-zinc-800/80" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="h-4 w-3/4 rounded bg-zinc-800/80" />
                  <div className="h-3 w-28 rounded bg-zinc-800/50" />
                </div>
              </div>

              {/* Divider */}
              <div className="my-3.5 border-t border-zinc-800/70" />

              {/* Sender + Action */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="h-8 w-8 shrink-0 rounded-full border border-zinc-700/40 bg-zinc-800/80" />
                  <div className="min-w-0 space-y-1.5">
                    <div className="h-3.5 w-24 rounded bg-zinc-800/80" />
                    <div className="h-3 w-36 rounded bg-zinc-800/50" />
                  </div>
                </div>
                <div className="h-9 w-9 shrink-0 rounded-xl border border-zinc-700/40 bg-zinc-800/70" />
              </div>
            </div>
          ))}
        </div>

        {/* TABLE SKELETON (>= md) */}
        <div className="hidden overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/50 shadow-xl shadow-black/20 backdrop-blur-sm md:block">
          {/* TABLE HEADER (SENDER | FILE | ACTION) */}
          <div className="grid grid-cols-12 gap-4 border-b border-zinc-800/80 bg-zinc-900/50 px-6 py-4">
            <div className="col-span-5 h-3.5 w-20 rounded bg-zinc-800/70" />
            <div className="col-span-5 h-3.5 w-14 rounded bg-zinc-800/70" />
            <div className="col-span-2 ml-auto h-3.5 w-16 rounded bg-zinc-800/70" />
          </div>

          {/* TABLE ROWS (pageSize=5) */}
          <div className="divide-y divide-zinc-800/70">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="grid grid-cols-12 items-center gap-4 px-6 py-4"
              >
                <div className="col-span-5 flex min-w-0 items-center gap-3">
                  <div className="h-9 w-9 shrink-0 rounded-full border border-zinc-700/40 bg-zinc-800/80" />
                  <div className="min-w-0 space-y-1.5">
                    <div className="h-4 w-28 rounded bg-zinc-800/80" />
                    <div className="h-3 w-44 max-w-full rounded bg-zinc-800/50" />
                  </div>
                </div>
                <div className="col-span-5 flex min-w-0 items-center gap-3.5">
                  <div className="h-11 w-11 shrink-0 rounded-xl border border-zinc-700/40 bg-zinc-800/80" />
                  <div className="min-w-0 space-y-1.5">
                    <div className="h-4 w-32 max-w-full rounded bg-zinc-800/80" />
                    <div className="h-3 w-20 rounded bg-zinc-800/50" />
                  </div>
                </div>
                <div className="col-span-2 flex justify-end">
                  <div className="h-9 w-9 rounded-xl border border-zinc-700/40 bg-zinc-800/70" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PAGINATION SKELETON */}
        <div className="flex items-center justify-center gap-2 pt-2">
          <div className="h-9 w-14 rounded-xl border border-zinc-700/40 bg-zinc-800/70" />
          <div className="h-9 w-9 rounded-xl border border-zinc-700/50 bg-zinc-800/90" />
          <div className="h-9 w-14 rounded-xl border border-zinc-700/40 bg-zinc-800/70" />
        </div>
      </div>
    </div>
  );
}