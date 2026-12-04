"use client";

import { track } from "@/lib/track";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import {
  TbBriefcase, TbCalendarOff, TbCash, TbCheckbox, TbChecklist, TbClockHour4, TbCurrencyRupee, TbFileCertificate, TbFileInvoice,
  TbInbox, TbMessageCircle, TbMoonStars, TbReceipt, TbSpeakerphone, TbSunHigh, TbSunrise, TbTargetArrow, TbTicket, TbUserPlus,
  TbUserSearch,
} from "react-icons/tb";
import { AdminDashboardShell } from "@/components/Admin/Common/AdminDashboardShell/AdminDashboardShell";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";
import { usePermissions } from "@/context/PermissionsContext";
import { SITE_SCOPED_MODULES, useActiveBrand, type SiteScopedModule } from "@/lib/sites";
import { MODULES, NAV_SECTIONS, entryRoute, moduleTone } from "@/components/Admin/Common/navConfig";
import { selectUnreadTotal, useTeamChat } from "@/components/Admin/Chat/store";
import { AttentionList, Card, TeamPulse, TodayPanel, WorkspaceLauncher, type AttentionRow, type LauncherTile } from "./HomeSections";
import { ProfileDesk, shortcutsFor } from "./ProfileDesk";
import { SetupChecklist, TailorCard, setupComplete } from "./SetupChecklist";
import type { DashboardStats, HomeSummary, HomeTab, SetupStep } from "./types";

const LAUNCHER_KEY = "rhinon.home.launcher";
const TAILOR_HIDDEN_KEY = "rhinon.home.tailor-hidden";

const TAB_LABEL: Record<HomeTab, string> = { overview: "Overview", me: "My day", sell: "Sell", deliver: "Deliver", people: "People" };
const TAB_LINE: Record<HomeTab, string> = {
  overview: "here is what needs you across the workspace",
  me: "here is your day",
  sell: "here is what needs you to win clients",
  deliver: "here is what needs you to deliver the work",
  people: "here is what needs you for your team",
};

function greeting(name: string): { text: string; icon: React.ReactNode } {
  const h = new Date().getHours();
  const first = name.trim().split(/\s+/)[0] || "there";
  if (h < 5) return { text: `Working late, ${first}`, icon: <TbMoonStars size={22} className="text-indigo-400" /> };
  if (h < 12) return { text: `Good morning, ${first}`, icon: <TbSunrise size={22} className="text-amber-400" /> };
  if (h < 17) return { text: `Good afternoon, ${first}`, icon: <TbSunHigh size={22} className="text-yellow-400" /> };
  return { text: `Good evening, ${first}`, icon: <TbMoonStars size={22} className="text-indigo-400" /> };
}

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * Home: open the app, see what needs you, and get to it in one click.
 *
 * Home opens on a tab for the person's job. Owners get Overview (everything
 * waiting on them across the profiles the workspace runs); everyone gets My
 * day; people who sell, deliver or run the team get Sell, Deliver or People —
 * each its own "Needs you" list, a few numbers and the pages that job uses
 * most. The tab they pick is remembered on their account.
 */
function HomeContent() {
  const pathname = usePathname();
  const role = pathname.split("/")[1] || "";
  const { has, isOwner, effectiveRoleSlug, fullName, ready, account } = usePermissions();
  const disabled = account.organization?.disabledModules ?? [];
  const { slug: brandSlug } = useActiveBrand();
  const unreadChat = useTeamChat(selectUnreadTotal);

  const [summary, setSummary] = useState<HomeSummary | null>(null);
  const [tab, setTab] = useState<HomeTab | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [clockBusy, setClockBusy] = useState(false);
  const [tailorHidden, setTailorHidden] = useState(false);
  const [launcherFolded, setLauncherFolded] = useState(false);
  const [today, setToday] = useState("");
  const requestSeq = useRef(0);

  const hrefFor = useCallback(
    (moduleKey: string, rest = "") => {
      const scoped = SITE_SCOPED_MODULES.includes(moduleKey as SiteScopedModule);
      const base = scoped && brandSlug ? `/${role}/${moduleKey}/${brandSlug}` : `/${role}/${moduleKey}`;
      return rest ? `${base}/${rest}` : base;
    },
    [brandSlug, role]
  );

  const loadStats = useCallback(() => {
    // Attendance and the team's dates still come from the long-standing stats
    // endpoint (the mobile app reads it too); a failure there only hides them.
    apiFetch<DashboardStats>("/dashboard/stats").then(setStats).catch(() => {});
  }, []);

  const load = useCallback((wanted?: HomeTab) => {
    const seq = ++requestSeq.current;
    setLoading(true);
    setError("");
    apiFetch<HomeSummary>(wanted ? `/home/summary?tab=${wanted}` : "/home/summary")
      .then((s) => {
        // A slow answer for a tab the person already left must not overwrite the one they're on.
        if (seq !== requestSeq.current) return;
        setSummary(s);
        setTab(s.tabs?.current ?? "overview");
      })
      .catch((err) => seq === requestSeq.current && setError(err instanceof Error ? err.message : "Could not load your home screen"))
      .finally(() => seq === requestSeq.current && setLoading(false));
  }, []);

  useEffect(() => {
    load();
    loadStats();
    setToday(new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }));
    try {
      setLauncherFolded(window.localStorage.getItem(LAUNCHER_KEY) === "folded");
      setTailorHidden(window.sessionStorage.getItem(TAILOR_HIDDEN_KEY) === "1");
    } catch {
      /* storage blocked: defaults stay */
    }
  }, [load, loadStats]);

  const switchTab = (next: HomeTab) => {
    if (next === tab) return;
    setTab(next);
    track("home_tab", { tab: next });
    load(next);
    // Remembered on the account so every device opens on the same tab.
    apiFetch("/home/preferences", { method: "PUT", body: JSON.stringify({ homeTab: next }) }).catch(() => {});
  };

  const toggleLauncher = () => {
    setLauncherFolded((folded) => {
      try {
        window.localStorage.setItem(LAUNCHER_KEY, folded ? "open" : "folded");
      } catch {
        /* ignore */
      }
      return !folded;
    });
  };

  const hideTailor = () => {
    setTailorHidden(true);
    try {
      window.sessionStorage.setItem(TAILOR_HIDDEN_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const clockAction = async (path: string) => {
    setClockBusy(true);
    try {
      await apiFetch(path, { method: "POST" });
    } catch {
      /* already in that state, or not allowed: the refresh shows the truth */
    } finally {
      setClockBusy(false);
      loadStats();
    }
  };

  const on = (moduleKey: string) => !disabled.includes(moduleKey);
  const current: HomeTab = tab ?? summary?.tabs?.current ?? "overview";
  const tabs = summary?.tabs?.available ?? [];

  /* -------- Overview: needs your attention, most urgent first -------- */
  const a = summary?.attention ?? {};
  const rows: AttentionRow[] = [];
  const add = (key: string, count: number | undefined, label: (n: number) => string, action: string, href: string, icon: IconType, toneKey: string) => {
    if (count && count > 0) rows.push({ key, count, label: label(count), action, href, icon, tone: moduleTone(toneKey) });
  };
  const approvals = `/${role}/approvals`;
  const myTasks = `/${role}/work/tasks?scope=my`;
  add("chats", a.chatsWaiting, (n) => plural(n, "website visitor waiting for a reply", "website visitors waiting for a reply"), "Answer", hrefFor("chatbot", "chats"), TbMessageCircle, "chatbot");
  add("leave", a.leaveApprovals, (n) => plural(n, "leave request to approve", "leave requests to approve"), "Review", approvals, TbCalendarOff, "attendance");
  add("attendance", a.attendanceApprovals, (n) => plural(n, "attendance correction to approve", "attendance corrections to approve"), "Review", approvals, TbClockHour4, "attendance");
  add("reimbursements", a.reimbursementApprovals, (n) => plural(n, "reimbursement claim to review", "reimbursement claims to review"), "Review", approvals, TbReceipt, "payroll");
  add("overdue", a.tasksOverdue, (n) => plural(n, "overdue task", "overdue tasks"), "See tasks", myTasks, TbCheckbox, "work");
  add("inbox", a.inboxUnread, (n) => plural(n, "unread email in your Inbox", "unread emails in your Inbox"), "Open", hrefFor("inbox"), TbInbox, "inbox");
  add("tickets", a.ticketsAssigned, (n) => plural(n, "open ticket assigned to you", "open tickets assigned to you"), "Open", hrefFor("chatbot", "tickets"), TbTicket, "chatbot");
  add("due", a.tasksDueToday, (n) => plural(n, "task due today", "tasks due today"), "See tasks", myTasks, TbCheckbox, "work");
  add("sign", a.documentsToSign, (n) => plural(n, "document waiting for your signature", "documents waiting for your signature"), "Open", `/${role}/documents`, TbFileCertificate, "documents");
  add("deals", a.dealsPastClose, (n) => plural(n, "of your deals is past its close date", "of your deals are past their close date"), "Update", hrefFor("crm", "deals"), TbCurrencyRupee, "crm");

  /* -------- Your workspace: every module that's on, grouped like the sidebar -------- */
  const l = summary?.launcher ?? {};
  const metric = (key: string): string | undefined => {
    const n = key === "chat" ? unreadChat : l[key];
    // A zero says nothing useful on a tile; it only adds noise.
    if (!n) return undefined;
    switch (key) {
      case "crm": return `${n} open ${plural(n, "deal", "deals")}`;
      case "outreach": return `${n} live ${plural(n, "campaign", "campaigns")}`;
      case "inbox": return `${n} unread`;
      case "chatbot": return `${n} ${plural(n, "chat", "chats")} today`;
      case "work": return `${n} open ${plural(n, "task", "tasks")}`;
      case "chat": return `${n} unread`;
      case "meetings": return `${n} today`;
      case "employees": return `${n} ${plural(n, "person", "people")}`;
      case "attendance": return `${n} in today`;
      default: return undefined;
    }
  };
  const launcherSections = NAV_SECTIONS.map((section) => ({
    key: section.key,
    label: section.label,
    tiles: section.items
      .filter((entry) => has(...entry.permissions) && on(MODULES[entry.key]?.parent ?? entry.key))
      .map((entry): LauncherTile | null => {
        const route = entryRoute(entry, has);
        if (!route) return null;
        return {
          key: entry.key,
          label: MODULES[entry.key].label,
          description: entry.description,
          href: hrefFor(route),
          icon: MODULES[entry.key].icon,
          tone: moduleTone(entry.key),
          metric: metric(entry.key),
        };
      })
      .filter((tile): tile is LauncherTile => tile !== null),
  })).filter((section) => section.tiles.length > 0);

  /* -------- Quick actions: the likely first moves for this tab -------- */
  type Action = { label: string; href: string; icon: IconType } | null;
  const actions: Record<string, Action> = {
    lead: on("crm") && has("crm:write") ? { label: "Add a lead", href: `${hrefFor("crm")}?new=1`, icon: TbTargetArrow } : null,
    campaign: on("outreach") && has("outreach:write") ? { label: "New campaign", href: hrefFor("outreach", "campaigns"), icon: TbSpeakerphone } : null,
    chats: on("chatbot") && has("chatbot:read") ? { label: "Live chats", href: hrefFor("chatbot", "chats"), icon: TbMessageCircle } : null,
    project: on("work") && has("work:write") ? { label: "New project", href: `/${role}/work/projects?new=1`, icon: TbBriefcase } : null,
    requests: on("work") && has("work:read") ? { label: "Client requests", href: `/${role}/work/changes`, icon: TbChecklist } : null,
    invite: on("employees") && has("employees:write") ? { label: "Add a teammate", href: `/${role}/employees?invite=1`, icon: TbUserPlus } : null,
    hiring: on("employees") && has("employees:write") ? { label: "Hiring", href: `/${role}/employees/hiring`, icon: TbUserSearch } : null,
    payroll: on("payroll") && has("payroll:write") ? { label: "Run payroll", href: `/${role}/payroll/run`, icon: TbCash } : null,
    leave: on("attendance") && has("leave:read") && effectiveRoleSlug !== "superadmin" ? { label: "Request leave", href: `/${role}/leave/requests`, icon: TbCalendarOff } : null,
    tasks: on("work") && has("work:read") ? { label: "My tasks", href: myTasks, icon: TbCheckbox } : null,
    payslips: on("payroll") && has("payslips:read") && effectiveRoleSlug !== "superadmin" ? { label: "Payslips", href: `/${role}/payroll/payslips`, icon: TbFileInvoice } : null,
  };
  const setup = summary?.setup ?? null;
  const overviewOrder = setup?.profiles?.length
    ? setup.profiles.flatMap((p) => ({ sell: ["lead", "campaign"], deliver: ["project", "tasks"], people: ["invite", "payroll"] })[p])
    : ({ sell: ["lead", "campaign", "invite", "project"], deliver: ["project", "lead", "invite", "tasks"], team: ["invite", "leave", "project", "tasks"] } as Record<string, string[]>)[setup?.goal ?? ""] ??
      ["lead", "project", "leave", "tasks", "invite", "campaign"];
  const ORDER: Record<HomeTab, string[]> = {
    overview: overviewOrder,
    me: ["leave", "tasks", "payslips"],
    sell: ["lead", "campaign", "chats"],
    deliver: ["project", "tasks", "requests"],
    people: ["invite", "payroll", "hiring"],
  };
  const quickActions = [...new Set(ORDER[current])].map((key) => actions[key]).filter((x): x is NonNullable<Action> => !!x).slice(0, 4);

  /* -------- Setup: the "Tailor" prompt and the checklist (owner of a customer workspace) -------- */
  const showTailor = !!setup && isOwner && !setup.completedAt && !setup.dismissed && !tailorHidden;
  const showSetup = !!setup && isOwner && !setup.dismissed && !setupComplete(setup) && (current === "overview" || tabs.length <= 1);
  const stepHref = (step: SetupStep): string | null => {
    switch (step) {
      case "verifyEmail": return null;
      case "inviteTeam": return `/${role}/employees?invite=1`;
      case "importContacts": return hrefFor("crm");
      case "firstCampaign": return hrefFor("outreach", "campaigns");
      case "firstProject": return `/${role}/work/projects?new=1`;
      case "installChatbot": return hrefFor("chatbot");
      case "leaveTypes": return `/${role}/leave/policies`;
      case "importPeople": return `/${role}/employees`;
      case "workRules": return `/${role}/attendance/governance`;
      case "salarySetup": return `/${role}/payroll/employees`;
      case "sharePortal": return `/${role}/work/projects`;
    }
  };
  const patchSetup = (patch: Partial<NonNullable<HomeSummary["setup"]>>) =>
    setSummary((s) => (s && s.setup ? { ...s, setup: { ...s.setup, ...patch } } : s));

  const clock =
    on("attendance") && has("attendance:read") && effectiveRoleSlug !== "superadmin" && stats
      ? {
          attendance: stats.todayAttendance,
          busy: clockBusy,
          onClockIn: () => clockAction("/attendance/clock-in"),
          onClockOut: () => clockAction("/attendance/clock-out"),
          onToggleBreak: () => {
            const att = stats.todayAttendance;
            const onBreak = !!att?.breaks?.length && !att.breaks[att.breaks.length - 1].end;
            clockAction(onBreak ? "/attendance/break-end" : "/attendance/break-start");
          },
        }
      : null;

  const name = stats?.currentUser.fullName || fullName;
  const hello = greeting(name);
  const firstLoad = loading && !summary;

  const todayPanel = (
    <TodayPanel
      loading={firstLoad}
      clock={clock}
      schedule={summary?.today.workSchedule ?? null}
      meetings={summary?.today.meetings ?? []}
      tasks={summary?.today.tasks ?? []}
      taskHref={(t) => (t.projectId ? `/${role}/work/projects/${t.projectId}?task=${t.id}` : myTasks)}
      leaveBalance={summary?.today.leaveBalance ?? null}
      leaveHref={on("attendance") && has("leave:read") ? `/${role}/leave/requests` : null}
    />
  );
  const pulse = summary?.pulse && stats ? (
    <TeamPulse pulse={summary.pulse} birthdays={stats.birthdays} anniversaries={stats.anniversaries} attendanceHref={`/${role}/attendance`} />
  ) : null;
  const payslip = summary?.desk?.tab === "me" ? summary.desk.latestPayslip : null;

  return (
    <div className="h-full w-full overflow-auto rounded-xl glass-panel">
      <div className="mx-auto max-w-[1200px] space-y-4 p-4 sm:space-y-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {hello.icon}
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">{name || ready ? hello.text : "Loading…"}</h1>
              <p className="text-sm text-muted-foreground">{today ? `${today} · ${TAB_LINE[current]}` : `Here is ${TAB_LINE[current].replace(/^here is /, "")}`}</p>
            </div>
          </div>
          {tabs.length > 1 && (
            <div role="tablist" aria-label="Home views" className="inline-flex max-w-full overflow-x-auto rounded-lg border border-border bg-card/60 p-0.5" data-testid="home-tabs">
              {tabs.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={t === current}
                  onClick={() => switchTab(t)}
                  className={cn(
                    "whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    t === current ? "bg-foreground text-background shadow-xs" : "text-muted-foreground hover:text-foreground"
                  )}
                  data-testid={`home-tab-${t}`}
                >
                  {TAB_LABEL[t]}
                </button>
              ))}
            </div>
          )}
        </div>

        {quickActions.length > 0 && (
          <div className="flex flex-wrap gap-2" data-testid="quick-actions">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.label} href={action.href} prefetch={false} onClick={() => track("home_quick_action", { action: action.label, tab: current })} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground/90 shadow-xs transition-colors hover:bg-card">
                  <Icon size={15} className="text-muted-foreground" /> {action.label}
                </Link>
              );
            })}
          </div>
        )}

        {showTailor && <TailorCard setupHref={`/${role}/setup`} onHide={hideTailor} />}
        {showSetup && setup && <SetupChecklist setup={setup} hrefFor={stepHref} onDismiss={() => patchSetup({ dismissed: true })} />}

        {current === "overview" ? (
          <>
            <AttentionList rows={rows} loading={firstLoad || (loading && summary?.tabs?.current !== "overview")} error={summary ? "" : error} onRetry={() => load(current)} />
            <div className="grid gap-4 lg:grid-cols-5">
              <div className="space-y-4 lg:col-span-2">
                {todayPanel}
                {pulse}
              </div>
              <div className="lg:col-span-3">
                {launcherSections.length > 0 && <WorkspaceLauncher sections={launcherSections} collapsed={launcherFolded} onToggle={toggleLauncher} />}
              </div>
            </div>
          </>
        ) : (
          <>
            <ProfileDesk
              tab={current}
              desk={summary?.desk?.tab === current ? summary.desk : null}
              loading={loading}
              error={error}
              onRetry={() => load(current)}
              hrefFor={hrefFor}
              shortcuts={shortcutsFor(current, has, disabled)}
            />
            <div className="grid gap-4 lg:grid-cols-5">
              <div className="lg:col-span-3">{todayPanel}</div>
              <div className="space-y-4 lg:col-span-2">
                {current === "people" && pulse}
                {payslip && (
                  <Card title="Payslip" icon={<TbFileInvoice size={15} />} testId="latest-payslip">
                    <div className="flex items-center justify-between gap-3 px-5 py-4 text-sm">
                      <span className="text-foreground/90">{`Your ${MONTHS[payslip.month - 1]} ${payslip.year} payslip is ready`}</span>
                      <Link href={`/${role}/payroll/payslips`} prefetch={false} className="text-xs font-medium text-primary hover:underline">Open</Link>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <AdminDashboardShell>
      <HomeContent />
    </AdminDashboardShell>
  );
}
