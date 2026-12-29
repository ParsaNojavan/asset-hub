import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { ArrowUpRight, Inbox } from "lucide-react";
import { createIconGetter } from "@/utils/getIcon";
import { SmartImage } from "@/app/components/SmartImage";

interface InboxItem {
  asset: {
    id: string;
    fileName: string;
    contentType: string;
  };
  user: {
    username: string;
    email: string;
    imgUrl: string;
  };
}

export default async function InboxTable({
  inboxItems,
}: {
  inboxItems: InboxItem[];
}) {
  const cookieStore = await cookies();
  const iconPack = cookieStore.get("iconPack")?.value || "default";

  const getIcon = createIconGetter({
    server: () => iconPack,
  });

  if (!inboxItems || inboxItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-container/40 px-6 py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
          <Inbox size={26} />
        </div>
        <h3 className="mt-4 text-base font-semibold text-foreground">
          Your inbox is empty
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-zinc-500">
          When someone shares a file or asset with you, it will appear right
          here.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* MOBILE VIEW: Stacked Cards */}
      <div className="space-y-4 md:hidden">
        {inboxItems.map((item) => (
          <div
            key={item.asset.id}
            className="rounded-2xl border border-zinc-800/80 bg-container/50 p-4 shadow-lg shadow-black/20 backdrop-blur-sm"
          >
            {/* File Info */}
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center p-1">
                <Image
                  src={getIcon(item.asset.contentType)}
                  alt={item.asset.fileName}
                  width={36}
                  height={36}
                  className="object-contain drop-shadow-md"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {item.asset.fileName}
                </p>
                <p className="truncate text-xs text-zinc-500">
                  {item.asset.contentType}
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="my-3.5 border-t border-zinc-800/70" />

            {/* Sender + Action */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <SmartImage
                  src={item.user.imgUrl}
                  alt={item.user.username}
                  fallbackText={item.user.username || item.user.email || "U"}
                  width={32}
                  height={32}
                  className="h-8 w-8 shrink-0 rounded-full border border-zinc-700/80 bg-zinc-800 object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">
                    {item.user.username}
                  </p>
                  <p className="truncate text-[11px] text-zinc-500">
                    {item.user.email}
                  </p>
                </div>
              </div>

              <Link
                href={`/dashboard/inbox/${item.asset.id}`}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-800/80 bg-container/60 text-zinc-400 transition hover:bg-container hover:text-foreground"
              >
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW: Table */}
      <div className="hidden overflow-hidden rounded-2xl border border-zinc-800/80 bg-container/50 shadow-xl shadow-black/20 backdrop-blur-sm md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="border-b border-zinc-800/80 bg-zinc-900/50 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="min-w-[200px] px-6 py-4 text-left font-medium">
                  Sender
                </th>
                <th className="min-w-[220px] px-6 py-4 text-left font-medium">
                  File
                </th>
                <th className="min-w-[130px] px-6 py-4 text-right font-medium">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-800/70">
              {inboxItems.map((item) => (
                <tr
                  key={item.asset.id}
                  className="group transition-colors hover:bg-zinc-900/40"
                >
                  {/* Sender */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <SmartImage
                        src={item.user.imgUrl}
                        alt={item.user.username}
                        fallbackText={item.user.username || item.user.email || "U"}
                        width={36}
                        height={36}
                        className="h-9 w-9 shrink-0 rounded-full border border-zinc-700/80 bg-zinc-800 object-cover"
                      />
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">
                          {item.user.username}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {item.user.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* File */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center p-1.5">
                        <Image
                          src={getIcon(item.asset.contentType)}
                          alt={item.asset.fileName}
                          width={36}
                          height={36}
                          className="object-contain drop-shadow-md transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">
                          {item.asset.fileName}
                        </p>
                        <p className="truncate text-xs text-zinc-500">
                          {item.asset.contentType}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/dashboard/inbox/${item.asset.id}`}
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-800/80 bg-container/60 text-zinc-400 transition hover:bg-container hover:text-foreground"
                    >
                      <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}