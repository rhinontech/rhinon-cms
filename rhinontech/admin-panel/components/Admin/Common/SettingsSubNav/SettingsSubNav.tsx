"use client";

import { usePathname } from "next/navigation";
import { TbSettings, TbShieldLock, TbBooks, TbBook, TbFileText, TbCalendarEvent, TbRocket, TbCreditCard, TbAt, TbCode, TbHistory, TbDatabaseExport, TbPlugConnected, TbMailbox } from "react-icons/tb";
import { MdOutlineCloud } from "react-icons/md";
import { CollapsibleSubNav, type SubNavItem } from "@/components/Admin/Common/CollapsibleSubNav/CollapsibleSubNav";
import { usePermissions } from "@/context/PermissionsContext";

/** Shared sub-nav for Settings, which absorbs Docs Access and Provisioning. */
export function SettingsSubNav() {
  const pathname = usePathname();
  const roleSlug = pathname.split("/")[1];
  const base = `/${roleSlug}/settings`;
  const { has, isOwner, isPlatformOwner, effectiveRoleSlug } = usePermissions();

  const items: SubNavItem[] = [
    { label: "General", href: base, icon: <TbSettings size={18} />, exact: true },
    { label: "Connected accounts", href: `${base}/accounts`, icon: <TbPlugConnected size={18} /> },
    // Workspace-level: plan, sending domain, API access, the activity trail, your data.
    ...(has("settings:read")
      ? [
          { label: "Plan & usage", href: `${base}/billing`, icon: <TbCreditCard size={18} /> },
          { label: "Email domain", href: `${base}/email-domain`, icon: <TbAt size={18} /> },
        ]
      : []),
    // Shared mailboxes (hello@, support@) sit beside the domain they send from.
    // Handing them out is the Super Admin's call alone, as it was under Team.
    ...(effectiveRoleSlug === "superadmin"
      ? [{ label: "Email addresses", href: `${base}/email-addresses`, icon: <TbMailbox size={18} /> }]
      : []),
    // The workspace API key only reads published Content, which is a platform-only
    // module, so it does nothing for a customer yet. Back for everyone with a real API.
    ...(isPlatformOwner ? [{ label: "Developers", href: `${base}/developers`, icon: <TbCode size={18} /> }] : []),
    ...(has("settings:write") ? [{ label: "Activity log", href: `${base}/audit-log`, icon: <TbHistory size={18} /> }] : []),
    ...(has("settings:read") ? [{ label: "Data & privacy", href: `${base}/data`, icon: <TbDatabaseExport size={18} /> }] : []),
    ...(has("settings:write")
      ? [
          { label: "Roles & Permissions", href: `${base}/roles`, icon: <TbShieldLock size={18} /> },
          { label: "Access Governance", href: `${base}/governance`, icon: <TbBooks size={18} /> },
          { label: "Workspace calendar", href: `${base}/google-calendar`, icon: <TbCalendarEvent size={18} /> },
        ]
      : []),
    ...(has("deploy:read")
      ? [{ label: "Deploy", href: `${base}/deploy`, icon: <TbRocket size={18} /> }]
      : []),
    ...(has("employees:write")
      ? [{ label: "Letter Templates", href: `${base}/letter-templates`, icon: <TbFileText size={18} /> }]
      : []),
    ...(has("docsAccess:read")
      ? [{ label: "Docs Access", href: `/${roleSlug}/docs-access`, icon: <TbBook size={18} /> }]
      : []),
    ...(has("provisioning:read")
      ? [{ label: "Provisioning", href: `/${roleSlug}/provisioning`, icon: <MdOutlineCloud size={18} /> }]
      : []),
  ];

  return <CollapsibleSubNav title="Settings" items={items} inline={false} />;
}
