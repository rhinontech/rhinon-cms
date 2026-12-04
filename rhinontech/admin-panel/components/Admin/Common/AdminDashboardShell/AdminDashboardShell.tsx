import type React from "react";
import { SiteHeader } from "@/components/Admin/Common/SiteHeader/SiteHeader";
import { Sidebar } from "@/components/Admin/Common/Sidebar/Sidebar";
import { ConfirmDialogProvider } from "@/components/Admin/Common/ConfirmDialog";
import { PermissionsProvider } from "@/context/PermissionsContext";
import { AccountBanners } from "@/components/Admin/Common/AccountBanners/AccountBanners";
import { TeamChatProvider } from "@/components/Admin/Chat/TeamChatProvider";
import { CommandPalette } from "@/components/Admin/Common/CommandPalette/CommandPalette";
import { ModuleGate } from "@/components/Admin/Common/AdminDashboardShell/ModuleGate";

export function AdminDashboardShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <PermissionsProvider>
      <ConfirmDialogProvider>
        <TeamChatProvider />
        <CommandPalette />
        <div className="flex h-screen w-full overflow-hidden app-canvas">
          <Sidebar />
          <main className="flex min-h-0 min-w-0 flex-col m-2 gap-2 w-full">
            <SiteHeader />
            <AccountBanners />
            {/* Rounded here, not per page, so whatever a page's edge is — a collapsed
                sub-nav, a sticky header — the content panel keeps its corners. */}
            <div className={`min-h-0 flex-1 overflow-hidden rounded-xl ${className ?? ""}`}>
              <ModuleGate>{children}</ModuleGate>
            </div>
          </main>
        </div>
      </ConfirmDialogProvider>
    </PermissionsProvider>
  );
}
