export default function Loading() {
  return (
    <div className="relative h-full w-full overflow-y-auto px-4 py-8 sm:px-6 md:px-10 animate-pulse">
      <div className="relative z-10 mx-auto w-full max-w-5xl space-y-6">
        {/* BACK + BREADCRUMB PILL SKELETON */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 shrink-0 rounded-xl bg-zinc-800/80 border border-zinc-700/40" />
          <div className="h-9 w-64 max-w-full rounded-xl bg-zinc-800/70 border border-zinc-700/40" />
        </div>

        {/* MAIN FILE CARD SKELETON */}
        <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/50 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex items-start gap-4 border-b border-zinc-800/80 pb-6">
            <div className="h-14 w-16 shrink-0 rounded-xl bg-zinc-800/80 border border-zinc-700/40" />
            <div className="space-y-2.5">
              <div className="h-6 w-56 max-w-full rounded-lg bg-zinc-800/80" />
              <div className="h-3.5 w-36 rounded bg-zinc-800/60" />
              <div className="flex items-center gap-2 pt-1">
                <div className="h-6 w-6 shrink-0 rounded-full bg-zinc-800/80 border border-zinc-700/40" />
                <div className="h-3.5 w-16 rounded bg-zinc-800/70" />
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS SKELETON */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="h-11 w-full rounded-xl bg-zinc-800/80 border border-zinc-700/40 sm:w-40" />
            <div className="h-11 w-full rounded-xl bg-zinc-800/60 border border-zinc-700/40 sm:w-36" />
          </div>
        </div>

        {/* FILE DETAILS CARD SKELETON */}
        <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/50 p-6 backdrop-blur-sm sm:p-8 space-y-5">
          <div className="h-3.5 w-28 rounded bg-zinc-800/70" />
          <div className="divide-y divide-zinc-800/70">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 shrink-0 rounded bg-zinc-800/70" />
                  <div className="h-4 w-28 rounded bg-zinc-800/60" />
                </div>
                <div className="h-4 w-44 rounded bg-zinc-800/80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
