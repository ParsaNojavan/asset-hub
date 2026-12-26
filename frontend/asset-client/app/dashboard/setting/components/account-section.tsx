"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";
import ChangePassword from "./change-password";

export default function AccountSection() {
    const [passwordOpen, setPasswordOpen] = useState(false);

    return (
        <>
            <section className="grid grid-cols-1 gap-8 border-t border-zinc-800/80 pt-10 md:grid-cols-3">
                <div className="space-y-1">
                    <h2 className="text-base font-semibold text-foreground">Account</h2>
                    <p className="text-sm leading-relaxed text-zinc-500">
                        Manage security and credentials for your account.
                    </p>
                </div>

                <div className="md:col-span-2">
                    <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-800/80 bg-container/60 p-6 backdrop-blur-sm sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3.5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                                <KeyRound size={18} />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-foreground">
                                    Password
                                </h3>
                                <p className="text-xs text-zinc-500">
                                    Keep your account secure with a strong password.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setPasswordOpen(true)}
                            className="w-full cursor-pointer rounded-xl border border-zinc-700/80 bg-zinc-900/50 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-zinc-800 sm:w-auto"
                        >
                            Change Password
                        </button>
                    </div>
                </div>
            </section>

            <ChangePassword
                open={passwordOpen}
                onClose={() => setPasswordOpen(false)}
            />
        </>
    );
}