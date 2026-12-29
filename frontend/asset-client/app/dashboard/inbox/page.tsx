import { API_BASE_URL } from "../../../lib/config";
import { cookies } from "next/headers";
import apiProxy from "@/lib/apiProxy";
import InboxTable from "@/app/dashboard/inbox/components/inbox-table";
import Pagination from "@/app/components/pagination";

export default async function InboxPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const page = Number((await searchParams).page ?? "1") || 1;

  const res = await apiProxy(
    `${API_BASE_URL}/api/share-details/inbox?page=${page}&pageSize=5`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    }
  );

  const data = await res.json();
  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden px-4 py-10 sm:px-6 md:px-10">
      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Inbox
            </h1>
            <p className="text-sm text-zinc-400">
              Files and assets that other users have shared with you.
            </p>
          </div>
        </div>

        {/* TABLE */}
        <InboxTable inboxItems={items} />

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
