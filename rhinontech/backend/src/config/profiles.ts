/**
 * Profiles: the three jobs a workspace runs on Rhinon. The owner picks them at
 * signup; each switches a group of modules on. Keys match the admin panel's
 * NAV_SECTIONS (components/Admin/Common/navConfig.ts) — keep the two in step.
 */
export const PROFILES = ["sell", "deliver", "people"] as const;
export type Profile = (typeof PROFILES)[number];

export const PROFILE_MODULES: Record<Profile, readonly string[]> = {
  sell: ["crm", "outreach", "inbox", "chatbot", "analytics"],
  deliver: ["work", "chat", "meetings", "pages"],
  people: ["employees", "attendance", "payroll", "performance"],
};

/** Modules an owner may switch off. Home, Settings and the platform's own modules always stay. */
export const SWITCHABLE_MODULES: readonly string[] = PROFILES.flatMap((p) => PROFILE_MODULES[p]);

/** Modules that live inside another and follow its switch. */
export const MODULE_PARENT: Record<string, string> = { automation: "outreach", documents: "employees", leave: "attendance", hiring: "employees" };

/** The tabs a Home can open on. "me" is My day; "overview" is the owner's cross-profile view. */
export const HOME_TABS = ["overview", "me", "sell", "deliver", "people"] as const;
export type HomeTab = (typeof HOME_TABS)[number];

export const TEAM_SIZES = ["solo", "2-5", "6-20", "21-50", "50+"] as const;
export type TeamSize = (typeof TEAM_SIZES)[number];

/** The modules switched off when a workspace runs only `profiles`, minus any the owner kept on by hand. */
export function disabledModulesForProfiles(profiles: readonly Profile[], extraEnabled: readonly string[] = [], extraDisabled: readonly string[] = []): string[] {
  const on = new Set<string>([...profiles.flatMap((p) => PROFILE_MODULES[p]), ...extraEnabled]);
  for (const key of extraDisabled) on.delete(key);
  return SWITCHABLE_MODULES.filter((key) => !on.has(key));
}

/** Whether a module (or the module it lives inside) is on. */
export function moduleOn(disabled: readonly string[] | Set<string>, key: string): boolean {
  const set = disabled instanceof Set ? disabled : new Set(disabled);
  return !set.has(key) && !set.has(MODULE_PARENT[key] ?? "");
}

/** A profile counts as on while any of its modules is. */
export function profileOn(disabled: readonly string[] | Set<string>, profile: Profile): boolean {
  return PROFILE_MODULES[profile].some((key) => moduleOn(disabled, key));
}
