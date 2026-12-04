import { Router, Response } from "express";
import { authenticate, requireInternal, AuthRequest } from "../middleware/authenticate";
import { Organization, User } from "../models";
import { approvalCounts, homeSummary, pendingApprovals } from "../services/homeSummary";
import { workspaceContext, availableTabs } from "../services/homeTabs";
import { auditRequest } from "../services/audit";
import { PROFILES, SWITCHABLE_MODULES, TEAM_SIZES, HOME_TABS, disabledModulesForProfiles, type Profile } from "../config/profiles";
import { CLIENT_EVENTS, trackEvent, type ClientEventName } from "../services/productEvents";
import { rateLimit } from "../middleware/rateLimit";

/**
 * The Home screen: what needs this person's attention, their day, and the
 * first-run checklist. Internal staff only — collaborators live in the portal.
 */
const router = Router();
router.use(authenticate, requireInternal);

/** GET /home/summary?tab= — one request for the whole Home screen, for one tab (overview, me, sell, deliver, people). */
router.get("/summary", async (req: AuthRequest, res: Response) => {
  try {
    res.json(await homeSummary(req, req.query.tab));
  } catch (err) {
    console.error("[Home] summary failed:", err instanceof Error ? err.message : err);
    res.status(500).json({ message: "Could not load your home screen" });
  }
});

/** GET /home/approvals — every request waiting on a decision this person can make. */
router.get("/approvals", async (req: AuthRequest, res: Response) => {
  try {
    res.json(await pendingApprovals(req, (await workspaceContext(req)).disabled));
  } catch (err) {
    console.error("[Home] approvals failed:", err instanceof Error ? err.message : err);
    res.status(500).json({ message: "Could not load approvals" });
  }
});

/** GET /home/approvals/count — the sidebar badge. Counts only, so it stays cheap. */
router.get("/approvals/count", async (req: AuthRequest, res: Response) => {
  try {
    res.json(await approvalCounts(req, (await workspaceContext(req)).disabled));
  } catch {
    res.json({ total: 0 });
  }
});

const GOALS = ["sell", "deliver", "team"] as const;

/**
 * PUT /home/onboarding — the owner's answer to "what do you want to do first?",
 * or hiding the setup checklist. Stored on the workspace so every device agrees.
 */
router.put("/onboarding", async (req: AuthRequest, res: Response) => {
  if (req.user!.roleSlug !== "superadmin") {
    res.status(403).json({ message: "Only the workspace owner can change setup." });
    return;
  }
  const goal = req.body?.goal;
  const dismissed = req.body?.dismissed;
  if (goal !== undefined && !GOALS.includes(goal)) {
    res.status(400).json({ message: "Choose one of: sell, deliver, team." });
    return;
  }
  if (dismissed !== undefined && typeof dismissed !== "boolean") {
    res.status(400).json({ message: "dismissed must be true or false." });
    return;
  }

  const org = await Organization.findByPk(req.user!.organizationId);
  if (!org) { res.status(404).json({ message: "Workspace not found" }); return; }

  const now = new Date().toISOString();
  const onboarding = { ...(org.settings?.onboarding ?? {}) };
  if (goal !== undefined) Object.assign(onboarding, { goal, answeredAt: now });
  if (dismissed === true) onboarding.dismissedAt = now;
  if (dismissed === false) delete onboarding.dismissedAt;

  await org.update({ settings: { ...org.settings, onboarding } });
  if (goal !== undefined) trackEvent("onboarding_goal", req.user!.userId, { goal });
  res.json({ onboarding });
});

const isList = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === "string");

/**
 * PUT /home/setup — the setup page after signup: which profiles this workspace
 * runs (Sell / Deliver / People), any module switched on or off by hand, and
 * the team size. Writes the module switches the sidebar, Home and search obey.
 * `{ skip: true }` records that the owner chose to keep everything on.
 */
router.put("/setup", async (req: AuthRequest, res: Response) => {
  if (req.user!.roleSlug !== "superadmin") {
    res.status(403).json({ message: "Only the workspace owner can change setup." });
    return;
  }
  const { profiles, enabled, disabled, teamSize, skip } = req.body ?? {};
  const org = await Organization.findByPk(req.user!.organizationId);
  if (!org) { res.status(404).json({ message: "Workspace not found" }); return; }
  const now = new Date().toISOString();
  const onboarding = { ...(org.settings?.onboarding ?? {}) };

  if (skip === true) {
    onboarding.skippedAt = now;
    await org.update({ settings: { ...org.settings, onboarding } });
    trackEvent("onboarding_skipped", req.user!.userId);
    res.json({ onboarding, disabledModules: org.settings?.disabledModules ?? [] });
    return;
  }

  if (!isList(profiles) || profiles.length === 0 || profiles.some((p) => !(PROFILES as readonly string[]).includes(p))) {
    res.status(400).json({ message: "Choose at least one of: sell, deliver, people." });
    return;
  }
  for (const [name, list] of [["enabled", enabled], ["disabled", disabled]] as const) {
    if (list !== undefined && (!isList(list) || list.some((m) => !SWITCHABLE_MODULES.includes(m)))) {
      res.status(400).json({ message: `${name} must be a list drawn from: ${SWITCHABLE_MODULES.join(", ")}` });
      return;
    }
  }
  if (teamSize !== undefined && teamSize !== null && !(TEAM_SIZES as readonly string[]).includes(teamSize)) {
    res.status(400).json({ message: `teamSize must be one of: ${TEAM_SIZES.join(", ")}` });
    return;
  }

  const chosen = [...new Set(profiles)] as Profile[];
  const disabledModules = disabledModulesForProfiles(chosen, (enabled as string[] | undefined) ?? [], (disabled as string[] | undefined) ?? []);
  if (disabledModules.length === SWITCHABLE_MODULES.length) {
    res.status(400).json({ message: "Keep at least one module on." });
    return;
  }
  Object.assign(onboarding, { profiles: chosen, completedAt: now, ...(teamSize ? { teamSize } : {}) });
  delete onboarding.skippedAt;
  await org.update({ settings: { ...org.settings, onboarding, disabledModules } });
  void auditRequest(req, "workspace.setup_completed", { entityType: "organization", entityId: org.id, metadata: { profiles: chosen, disabledModules, teamSize: teamSize ?? null } });
  trackEvent("onboarding_completed", req.user!.userId, { profiles: chosen.join(","), teamSize: teamSize ?? null, modulesOff: disabledModules.length });
  res.json({ onboarding, disabledModules });
});

/** PUT /home/preferences — remember which Home tab this person opens on, on every device. */
router.put("/preferences", async (req: AuthRequest, res: Response) => {
  const homeTab = req.body?.homeTab;
  if (typeof homeTab !== "string" || !(HOME_TABS as readonly string[]).includes(homeTab)) {
    res.status(400).json({ message: `homeTab must be one of: ${HOME_TABS.join(", ")}` });
    return;
  }
  const { disabled } = await workspaceContext(req);
  if (!availableTabs(req, disabled).includes(homeTab as (typeof HOME_TABS)[number])) {
    res.status(400).json({ message: "That tab isn't available to you." });
    return;
  }
  const user = await User.findByPk(req.user!.userId, { attributes: ["id", "uiPreferences"] });
  if (!user) { res.status(404).json({ message: "User not found" }); return; }
  await user.update({ uiPreferences: { ...(user.uiPreferences ?? {}), homeTab: homeTab as (typeof HOME_TABS)[number] } });
  trackEvent("home_tab_saved", req.user!.userId, { tab: homeTab });
  res.json({ homeTab });
});

const eventLimiter = rateLimit({ name: "product-events", windowMs: 60_000, max: 60, message: "Too many events" });

/** POST /home/events — the few things only the browser sees (a search, a click on Home). Allowlisted names only. */
router.post("/events", eventLimiter, (req: AuthRequest, res: Response) => {
  const event = req.body?.event;
  if (!CLIENT_EVENTS.includes(event)) { res.status(400).json({ message: "Unknown event" }); return; }
  const raw = req.body?.props;
  // A handful of short string/number values, nothing free-form or large.
  const props = raw && typeof raw === "object"
    ? Object.fromEntries(Object.entries(raw).slice(0, 5).filter(([, v]) => typeof v === "number" || (typeof v === "string" && v.length <= 80)))
    : undefined;
  trackEvent(event as ClientEventName, req.user!.userId, props);
  res.status(204).end();
});

export default router;
