import { API_BASE_URL } from "../../../../lib/config";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cookies } from "next/headers";
import apiProxy from "@/lib/apiProxy";
import FileHeader from "@/app/components/file-header";
import ActionButtons from "@/app/dashboard/outbox/components/outbox-actions";
import SharedUsersTable from "../components/shared-user-table";

export default async function AssetDetailsPage({
  params,
}: {
  params: Promise<{ assetId: string }>;
}) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const { assetId } = await params;

  const result = await apiProxy(
    `${API_BASE_URL}/api/share-details/${assetId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    }
  );

  const outboxDetails = await result.json();
  const receivers = outboxDetails?.recivers ?? [];

  return (
    <div className="relative h-full w-full overflow-y-auto px-4 py-8 sm:px-6 md:px-10">
      <div className="relative z-10 mx-auto w-full max-w-5xl space-y-6">
        {/* BACK NAVIGATION */}
        <div>
          <Link
            href="/dashboard/outbox"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-800/80 bg-container/60 text-zinc-400 transition hover:bg-container hover:text-foreground"
          >
            <ArrowLeft size={15} />
          </Link>
        </div>

        {/* MAIN FILE CARD */}
        <div className="rounded-3xl border border-zinc-800/80 bg-container/50 p-6 backdrop-blur-sm sm:p-8">
          <FileHeader file={outboxDetails?.asset} />

          <div className="mt-8 border-t border-zinc-800/80 pt-6">
            <ActionButtons assetId={assetId} />
          </div>
        </div>

        {/* SHARED USERS SECTION */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-foreground">
                Shared Recipients
              </h2>
            </div>
            <span className="rounded-full border border-zinc-800 bg-container/60 px-2.5 py-0.5 text-xs font-medium text-zinc-400">
              {receivers.length} {receivers.length === 1 ? "user" : "users"}
            </span>
          </div>

          <SharedUsersTable Recivers={receivers} shareId={assetId} />
        </div>
      </div>
    </div>
  );
}
