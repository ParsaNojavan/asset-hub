export default function Loading() {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden px-4 py-10 sm:px-6 md:px-10 animate-pulse">
      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        {/* HEADER SKELETON */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="h-8 w-44 rounded-lg bg-zinc-800/80" />
            <div className="h-4 w-80 max-w-full rounded bg-zinc-800/60" />
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-10 rounded-xl bg-zinc-800/80 border border-zinc-700/40" />
            <div className="h-10 w-24 rounded-xl bg-zinc-800/80 border border-zinc-700/40" />
          </div>
        </div>

        {/* BREADCRUMB SKELETON */}
        <div className="flex items-center gap-2">
          <div className="h-7 w-14 rounded-lg bg-zinc-800/70 border border-zinc-700/40" />
        </div>

        {/* ASSETS GRID SKELETON */}
        <div className="grid grid-cols-2 gap-6 pt-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-3 py-2"
            >
              <div className="h-11 w-12 rounded-lg bg-zinc-800/80 border border-zinc-700/40" />
              <div className="h-3.5 w-24 rounded bg-zinc-800/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
