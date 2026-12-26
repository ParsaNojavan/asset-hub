import { Settings } from "lucide-react";
import EditProfile from "./components/profile";
import AppearanceSection from "@/app/dashboard/setting/components/appearance";
import IconSection from "@/app/dashboard/setting/components/icon-section";
import AccountSection from "./components/account-section";
import DangerZone from "@/app/dashboard/setting/components/danger-zone";

export default function SettingsPage() {
  return (
    <div className="relative flex justify-center overflow-hidden px-4 py-10 sm:px-6 md:px-8">

      <div className="relative z-10 w-full max-w-5xl space-y-12">
        {/* PAGE HEADER */}
        <div className="flex flex-col gap-2 border-b border-zinc-800/80 pb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Settings
          </h1>
          <p className="text-sm text-zinc-400">
            Manage your account settings, appearance preferences, and profile
            configuration.
          </p>
        </div>

        <div className="space-y-12">
          <EditProfile />
          <AppearanceSection />
          <IconSection />
          <AccountSection />
          <DangerZone />
        </div>
      </div>
    </div>
  );
}