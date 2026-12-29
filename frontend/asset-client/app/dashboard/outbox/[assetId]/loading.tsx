export default function Loading() {
  return (
    <div className="relative h-full w-full overflow-y-auto px-4 py-8 sm:px-6 md:px-10 animate-pulse">
      <div className="relative z-10 mx-auto w-full max-w-5xl space-y-6">
        {/* BACK NAVIGATION SKELETON */}
        <div>
          <div className="h-9 w-9 rounded-xl border border-zinc-800/80 bg-zinc-900/60" />
        </div>

        {/* MAIN FILE CARD SKELETON */}
        <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/50 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex items-start gap-4 border-b border-zinc-800/80 pb-6">
            <div className="h-14 w-16 shrink-0 rounded-xl border border-zinc-700/40 bg-zinc-800/80" />
            <div className="space-y-2.5">
              <div className="h-6 w-56 max-w-full rounded-lg bg-zinc-800/80" />
              <div className="h-3.5 w-36 rounded bg-zinc-800/60" />
              <div className="flex items-center gap-2 pt-1">
                <div className="h-6 w-6 shrink-0 rounded-full border border-zinc-700/40 bg-zinc-800/80" />
                <div className="h-3.5 w-16 rounded bg-zinc-800/70" />
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS SKELETON */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="h-10 w-full rounded-xl border border-zinc-700/40 bg-zinc-800/80 sm:w-32" />
            <div className="h-10 w-full rounded-xl border border-zinc-700/40 bg-zinc-800/60 sm:w-36" />
          </div>
        </div>

        {/* SHARED RECIPIENTS SECTION SKELETON */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="h-5 w-36 rounded bg-zinc-800/80" />
            <div className="h-6 w-16 rounded-full border border-zinc-800 bg-zinc-900/60" />
          </div>

          <div className="overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm">
            {/* TABLE HEADER (RECIPIENT | ACTION) */}
            <div className="grid grid-cols-12 gap-4 border-b border-zinc-800/80 bg-zinc-950/40 px-6 py-3.5">
              <div className="col-span-9 h-3.5 w-24 rounded bg-zinc-800/70" />
              <div className="col-span-3 h-3.5 w-14 rounded bg-zinc-800/70 ml-auto" />
            </div>

            {/* RECIPIENT ROWS */}
            <div className="divide-y divide-zinc-800/70">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-12 items-center gap-4 px-6 py-4"
                >
                  <div className="col-span-9 flex items-center gap-3 min-w-0">
                    <div className="h-9 w-9 shrink-0 rounded-full border border-zinc-700/40 bg-zinc-800/80" />
                    <div className="space-y-1.5 min-w-0">
                      <div className="h-4 w-32 rounded bg-zinc-800/80" />
                      <div className="h-3 w-48 max-w-full rounded bg-zinc-800/50" />
                    </div>
                  </div>
                  <div className="col-span-3 flex justify-end">
                    <div className="h-8 w-8 rounded-lg border border-zinc-700/40 bg-zinc-800/70" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
