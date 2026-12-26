import { ArrowLeft, ChevronRight, Folder } from "lucide-react";
import Link from "next/link";

interface BreadcrumbBarProps {
  breadcrumbs: string[];
  parentId?: string | null;
}

export function BreadcrumbBar({ breadcrumbs, parentId }: BreadcrumbBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 text-sm">
      {parentId && (
        <Link
          href={`/dashboard/assets?folderId=${parentId}`}
          title="Go back"
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-800/80 bg-container/60 text-zinc-400 transition hover:bg-container hover:text-foreground"
        >
          <ArrowLeft size={16} />
        </Link>
      )}

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-800/80 bg-container/50 px-3.5 py-2"
      >
        {breadcrumbs.map((crumb, i) => {
          const isLast = i === breadcrumbs.length - 1;
          return (
            <div key={`${crumb}-${i}`} className="flex items-center gap-1.5">
              <span
                className={
                  isLast
                    ? "font-medium text-foreground"
                    : "text-zinc-400"
                }
              >
                {crumb}
              </span>

              {!isLast && (
                <ChevronRight size={14} className="shrink-0 text-zinc-600" />
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}