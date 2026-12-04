import { Organization, User } from "../models";
import { hasPermission, type AuthRequest } from "../middleware/authenticate";
import { HOME_TABS, profileOn, moduleOn, type HomeTab } from "../config/profiles";

/**
 * Which Home tabs a person gets, and which one opens first.
 *
 * Profiles (Sell / Deliver / People) are switched on per workspace; a person
 * gets a profile's tab when they do that job — the permissions say so — and the
 * profile is on. Everyone has My day; owners and admins also get Overview.
 */

export interface WorkspaceContext {
  disabled: Set<string>;
  isPlatform: boolean;
  settings: Organization["settings"];
}

/** The workspace's switched-off modules, read once per request. Missing org = nothing switched off. */
export async function workspaceContext(req: AuthRequest): Promise<WorkspaceContext> {
  const org = await Organization.findByPk(req.user!.organizationId, { attributes: ["id", "settings", "isPlatform"] }).catch(() => null);
  return {
    disabled: new Set(org?.settings?.disabledModules ?? []),
    isPlatform: !!org?.isPlatform,
    settings: org?.settings ?? {},
  };
}

/** The role a template was made from opens on the job it was made for. */
const ROLE_DEFAULT_TAB: Record<string, HomeTab> = {
  superadmin: "overview",
  admin: "overview",
  hr: "people",
  "sales-rep": "sell",
  "sales-manager": "sell",
  "project-manager": "deliver",
};

export function availableTabs(req: AuthRequest, disabled: Set<string>): HomeTab[] {
  const can = (...perms: string[]) => hasPermission(req, ...perms);
  const slug = req.user!.roleSlug;
  const tabs = new Set<HomeTab>(["me"]);
  if (slug === "superadmin" || slug === "admin") tabs.add("overview");
  if (profileOn(disabled, "sell") && can("crm:write", "outreach:write", "chatbot:read")) tabs.add("sell");
  if (moduleOn(disabled, "work") && can("work:write")) tabs.add("deliver");
  if (profileOn(disabled, "people") && can("employees:write", "leave:write", "attendance:write", "payroll:write")) tabs.add("people");
  return HOME_TABS.filter((tab) => tabs.has(tab));
}

/** Requested tab → saved choice → the role's job → the only profile tab → My day. */
export function resolveTab(req: AuthRequest, available: HomeTab[], requested: unknown, saved: HomeTab | undefined): HomeTab {
  const ok = (tab: unknown): tab is HomeTab => typeof tab === "string" && (available as string[]).includes(tab);
  if (ok(requested)) return requested;
  if (ok(saved)) return saved;
  const byRole = ROLE_DEFAULT_TAB[req.user!.roleSlug];
  if (ok(byRole)) return byRole;
  const profiles = available.filter((tab) => tab !== "me" && tab !== "overview");
  if (profiles.length === 1) return profiles[0];
  return available.includes("overview") ? "overview" : "me";
}

export async function savedHomeTab(userId: string): Promise<HomeTab | undefined> {
  const user = await User.findByPk(userId, { attributes: ["id", "uiPreferences"] }).catch(() => null);
  return user?.uiPreferences?.homeTab;
}
