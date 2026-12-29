import { API_BASE_URL } from "../../../lib/config";
import AssetGrid from "@/app/dashboard/assets/components/asset-grid";
import { BreadcrumbBar } from "@/app/components/breadcrumb";
import { FolderGrid } from "@/app/dashboard/assets/components/folder-grid";
import Upload from "./components/upload";
import { cookies } from "next/headers";
import AddFolder from "./components/add-folder";
import apiProxy from "@/lib/apiProxy";

type Props = {
  searchParams: Promise<{
    folderId?: string;
  }>;
};

type Folder = {
  id: string;
  name: string;
  ParentFolderId: string;
  path: string;
};

type Asset = {
  fileName: string;
  id: string;
  contentType: string;
};

export default async function MyAssetsPage({ searchParams }: Props) {
  const params = await searchParams;
  const folderId = params?.folderId ?? null;

  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const endpoint = folderId
    ? `http://localhost:5139/api/folder/${folderId}/contents`
    : "http://localhost:5139/api/folder/me";

  const res = await apiProxy(endpoint, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  const data = await res.json();

  const folders: Folder[] = data?.subFolders ?? [];
  const assets: Asset[] = data?.subFiles ?? [];

  const rawPath: string = data?.path ?? "";
  const segments = rawPath ? rawPath.split("/") : [];
  const breadcrumbs = ["root", ...segments.slice(1)];

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden px-4 py-10 sm:px-6 md:px-10">
      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              My Assets
            </h1>
            <p className="text-sm text-zinc-400">
              Organize your folders, upload files, and manage your digital
              assets.
            </p>
          </div>

          <div className="flex gap-2">
            <AddFolder folderId={data?.folderId} />
            <Upload
              folderId={folderId}
              folderPath={segments.slice(1).join("/")}
            />
          </div>
        </div>

        {/* BREADCRUMB */}
        <BreadcrumbBar
          breadcrumbs={breadcrumbs}
          parentId={data?.parentFolderId}
        />

        {/* SUBFOLDERS */}
        {folders.length > 0 && <FolderGrid folders={folders} />}

        {/* FILES */}
        <AssetGrid assets={assets} />
      </div>
    </div>
  );
}