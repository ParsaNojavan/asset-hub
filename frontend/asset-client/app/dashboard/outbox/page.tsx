import { API_BASE_URL } from "../../../lib/config";
import { cookies } from "next/headers";
import apiProxy from "@/lib/apiProxy";
import OutboxGrid from "@/app/dashboard/outbox/components/outbox-grid";
import Pagination from "@/app/components/pagination";

export default async function OutboxPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const page = Number((await searchParams).page ?? "1") || 1;

  const result = await apiProxy(
    `${API_BASE_URL}/api/share-details/outbox?page=${page}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    }
  );

  const outbox = await result.json();
  const items = outbox?.items ?? [];
  const total = outbox?.total ?? 0;

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden px-4 py-10 sm:px-6 md:px-10">
      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Outbox
            </h1>
            <p className="text-sm text-zinc-400">
              Manage files you have shared with other users and control their
              access.
            </p>
          </div>
        </div>

        {/* FILES GRID */}
        <OutboxGrid outboxFiles={items} />

        {/* PAGINATION */}
        {total > 0 && (
          <div className="pt-2">
            <Pagination total={total} currentPage={page} />
          </div>
        )}
      </div>
    </div>
  );
}
