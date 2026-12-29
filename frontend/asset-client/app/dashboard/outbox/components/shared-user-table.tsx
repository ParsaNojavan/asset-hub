import { Users } from "lucide-react";
import DeleteUserButton from "./delete-user-button";
import { SmartImage } from "@/app/components/SmartImage";

interface Reciver {
  id: string;
  username: string;
  email: string;
  imgUrl: string;
}

export default function SharedUsersTable({
  Recivers,
  shareId,
}: {
  Recivers: Reciver[];
  shareId: string;
}) {
  if (!Recivers || Recivers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-container/40 px-6 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
          <Users size={22} />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-foreground">
          No recipients yet
        </h3>
        <p className="mt-1 text-xs text-zinc-500">
          Click &quot;Add User&quot; above to share this file with someone.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* MOBILE VIEW: Stacked Cards */}
      <div className="space-y-3 md:hidden">
        {Recivers.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-container/50 p-4 backdrop-blur-sm"
          >
            <div className="flex min-w-0 items-center gap-3">
              <SmartImage
                src={item.imgUrl}
                alt={item.username || item.email}
                fallbackText={item.username || item.email || "U"}
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 rounded-full border border-zinc-700/80 bg-zinc-800 object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {item.username}
                </p>
                <p className="truncate text-xs text-zinc-500">{item.email}</p>
              </div>
            </div>

            <DeleteUserButton userId={item.id} shareId={shareId} />
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW: Table */}
      <div className="hidden overflow-hidden rounded-2xl border border-zinc-800/80 bg-container/50 shadow-xl shadow-black/20 backdrop-blur-sm md:block">
        <table className="w-full text-sm">
          <thead className="border-b border-zinc-800/80 bg-zinc-900/50 text-xs uppercase tracking-wider text-zinc-400">
            <tr>
              <th className="px-6 py-4 text-left font-medium">Recipient</th>
              <th className="px-6 py-4 text-right font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-800/70">
            {Recivers.map((item) => (
              <tr
                key={item.id}
                className="transition-colors hover:bg-zinc-900/40"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <SmartImage
                      src={item.imgUrl}
                      alt={item.username || item.email}
                      fallbackText={item.username || item.email || "U"}
                      width={36}
                      height={36}
                      className="h-9 w-9 shrink-0 rounded-full border border-zinc-700/80 bg-zinc-800 object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-foreground">
                        {item.username}
                      </span>
                      <span className="text-xs text-zinc-500">
                        {item.email}
                      </span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4 text-right">
                  <DeleteUserButton userId={item.id} shareId={shareId} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}