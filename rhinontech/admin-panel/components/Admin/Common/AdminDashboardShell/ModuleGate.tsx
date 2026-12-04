"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { TbPlugConnectedX } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { usePermissions } from "@/context/PermissionsContext";
import { MODULES } from "@/components/Admin/Common/navConfig";

/**
 * A switched-off module is off everywhere, including old bookmarks and links in
 * emails: its pages show this instead of half-working. The data is untouched —
 * the owner can turn it back on from here; everyone else is told who can.
 * Not a permission: the API still decides who may read what.
 */
export function ModuleGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { account, isOwner, ready, refresh } = usePermissions();
  const [busy, setBusy] = useState(false);

  const segment = pathname.split("/")[2] ?? "";
  const moduleKey = MODULES[segment]?.parent ?? segment;
  const disabled = account.organization?.disabledModules ?? [];
  if (!ready || !disabled.includes(moduleKey)) return <>{children}</>;

  const label = MODULES[moduleKey]?.label ?? "This module";
  const role = pathname.split("/")[1] ?? "";

  const turnOn = async () => {
    setBusy(true);
    try {
      await apiFetch("/workspace/modules", { method: "PUT", body: JSON.stringify({ disabledModules: disabled.filter((k) => k !== moduleKey) }) });
      refresh();
      toast.success(`${label} is on.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not turn it on");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex h-full items-center justify-center bg-card/40 p-6" data-testid="module-off">
      <div className="max-w-sm text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <TbPlugConnectedX size={22} />
        </span>
        <h1 className="mt-4 text-lg font-semibold text-foreground">{`${label} is switched off for this workspace`}</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {isOwner
            ? "Nothing was deleted. Turn it back on and it returns to the menu, Home and search for everyone."
            : "Nothing was deleted. Ask the workspace owner to turn it on in Settings."}
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Button variant="outline" asChild>
            <Link href={`/${role}/dashboard`}>Go to Home</Link>
          </Button>
          {isOwner && (
            <Button onClick={turnOn} disabled={busy}>
              {busy ? "Turning on…" : `Turn on ${label}`}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
