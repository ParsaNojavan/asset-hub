import Image from "next/image";
import { cookies } from "next/headers";
import { createIconGetter } from "@/utils/getIcon";
import { SmartImage } from "@/app/components/SmartImage";

interface File {
  asset: {
    id: string;
    fileName: string;
    size: number;
    contentType: string;
    updatedAt: Date;
    createdAt: Date;
  };
  user?: {
    username: string;
    imgUrl: string;
    email: string;
  };
}

export default async function FileHeader({ file }: { file: File }) {
  const cookieStore = await cookies();
  const iconPack = cookieStore.get("iconPack")?.value || "default";

  const getIcon = createIconGetter({
    server: () => iconPack,
  });

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-5">
      {/* Icon */}
      <div className="shrink-0">
        <Image
          src={getIcon(file.asset.contentType)}
          alt={file.asset.fileName}
          width={72}
          height={72}
          className="object-contain drop-shadow-lg"
        />
      </div>

      {/* File info */}
      <div className="flex flex-col min-w-0">
        <h1 className="text-xl md:text-2xl font-semibold text-[header-text-color] break-words">
          {file.asset.fileName}
        </h1>

        <p className="text-sm text-zinc-400 mt-1">
          {file.asset.contentType} •{" "}
          {(file.asset.size / (1024 * 1024)).toFixed(2)} MB
        </p>

        {/* Owner */}
        {file.user && (
          <div className="flex items-center gap-2.5 mt-3">
            <SmartImage
              src={file.user.imgUrl}
              alt={file.user.username}
              fallbackText={file.user.username}
              width={28}
              height={28}
              className="rounded-full w-7 h-7 object-cover bg-zinc-800"
            />
            <span className="text-sm text-[small-text-color]">
              {file.user.username}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}