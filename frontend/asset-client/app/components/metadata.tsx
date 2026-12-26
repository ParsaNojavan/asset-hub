import {
  Calendar,
  Clock,
  FileType,
  HardDrive,
  Hash,
  User,
} from "lucide-react";

interface File {
  asset: {
    id: string;
    fileName: string;
    size: number;
    contentType: string;
    updatedAt: Date;
    createdAt: Date;
  };
  user: {
    username: string;
    email: string;
  };
}

function formatSize(bytes?: number) {
  if (!bytes && bytes !== 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export default function FileMetaData({ file }: { file: File }) {
  const rows = [
    {
      icon: Calendar,
      label: "Uploaded on",
      value: new Date(file.asset.createdAt).toLocaleString(),
    },
    {
      icon: Clock,
      label: "Last Modified",
      value: new Date(file.asset.updatedAt).toLocaleString(),
    },
    {
      icon: HardDrive,
      label: "File Size",
      value: formatSize(file.asset.size),
    },
    {
      icon: FileType,
      label: "Content Type",
      value: file.asset.contentType,
    },
    {
      icon: User,
      label: "Owner",
      value: file.user.email,
    },
    {
      icon: Hash,
      label: "File ID",
      value: file.asset.id,
      mono: true,
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
        File Details
      </h2>

      <div className="divide-y divide-zinc-800/70 rounded-xl border border-zinc-800/70 bg-zinc-950/30">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.label}
              className="flex flex-col gap-1 px-4 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="flex items-center gap-2.5 text-zinc-400">
                <Icon size={15} className="shrink-0 text-zinc-500" />
                <span>{row.label}</span>
              </div>

              <span
                className={`text-foreground sm:text-right break-all ${
                  row.mono ? "font-mono text-xs text-zinc-400" : "font-medium"
                }`}
              >
                {row.value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}