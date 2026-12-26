import Link from "next/link";
import { ArrowLeft, Download, Eye } from "lucide-react";
import { cookies } from "next/headers";
import apiProxy from "@/lib/apiProxy";
import FileHeader from "@/app/components/file-header";
import FileMetaData from "@/app/components/metadata";
import { BreadcrumbBar } from "@/app/components/breadcrumb";
import { canPreview } from "@/utils/previewableTypes";

export default async function AssetDetailsPage({
  params,
}: {
  params: Promise<{ assetId: string }>;
}) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const { assetId } = await params;

  const res = await apiProxy(
    `http://localhost:5139/api/asset-details/${assetId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    }
  );

  const data = await res.json();

  const rawPath: string = data?.asset?.storagePath ?? "";
  const segments = rawPath ? rawPath.split("/") : [];
  const breadcrumbs = ["root", ...segments.slice(1)];

  const backHref = data?.asset?.folderId
    ? `/dashboard/assets?folderId=${data.asset.folderId}`
    : "/dashboard/assets";

  return (
    <div className="relative h-full w-full overflow-y-auto px-4 py-8 sm:px-6 md:px-10">
      <div className="relative z-10 mx-auto w-full max-w-5xl space-y-6">
        {/* BACK NAVIGATION & BREADCRUMB */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div className="text-sm text-zinc-400">
            <BreadcrumbBar
              breadcrumbs={breadcrumbs}
              parentId={data?.asset?.folderId}
            />
          </div>
        </div>

        {/* MAIN FILE CARD */}
        <div className="rounded-3xl border border-zinc-800/80 bg-container/50 p-6 backdrop-blur-sm sm:p-8">
          <FileHeader file={data} />

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 border-t border-zinc-800/80 pt-8 sm:flex-row sm:justify-start">
            <a
              href={`/api/asset/download/${assetId}`}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-600 sm:w-auto"
            >
              <Download size={18} className="text-white" />
              <span>Download File</span>
            </a>

            {canPreview(data.asset.contentType) && (
              <a
                href={`/api/asset/preview/${assetId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/15 px-6 py-3 text-sm font-medium text-amber-400 transition hover:bg-amber-500 hover:text-white sm:w-auto"
              >
                <Eye size={18} />
                <span>Preview File</span>
              </a>
            )}
          </div>
        </div>

        {/* METADATA CARD */}
        <div className="rounded-3xl border border-zinc-800/80 bg-container/50 p-6 backdrop-blur-sm sm:p-8">
          <FileMetaData file={data} />
        </div>
      </div>
    </div>
  );
}