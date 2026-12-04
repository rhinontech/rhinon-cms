"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import type { IconType } from "react-icons";
import {
  TbArrowRight, TbBriefcase, TbCalendarOff, TbCash, TbChartBar, TbCheck, TbCheckbox, TbChecklist, TbCircleCheck, TbClockHour4,
  TbCurrencyRupee, TbFileCertificate, TbFileText, TbGauge, TbHourglass, TbInbox, TbLayoutGrid, TbLock, TbMessageCircle,
  TbMoodSmile, TbReceipt, TbRun, TbSparkles, TbTargetArrow, TbTicket, TbUserPlus, TbUserSearch, TbUsers, TbX,
} from "react-icons/tb";
import { apiFetch } from "@/lib/api";
import { approvalsChanged } from "@/lib/approvals";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { useConfirm } from "@/components/Admin/Common/ConfirmDialog";
import { moduleTone } from "@/components/Admin/Common/navConfig";
import { Card, SkeletonRows } from "./HomeSections";
import type { Desk, DeskItem, DeskRow, HomeTab } from "./types";

/**
 * A profile tab on Home (Sell, Deliver, People, My day): the work waiting on
 * this person for that job, a few numbers, and the pages they use most — all
 * one click away. The server decides which rows exist and their counts; this
 * file owns the words, the links and the inline approve buttons.
 */

export type HrefFor = (moduleKey: string, rest?: string) => string;

interface RowCopy {
  label: (n: number, row: DeskRow) => string;
  action: string;
  href: (to: HrefFor, row: DeskRow) => string;
  icon: IconType;
  tone: string;
  /** Rows whose items can be approved or rejected right here. */
  inline?: "leave" | "attendance" | "reimbursements";
}

const p = (n: number, one: string, many: string) => (n === 1 ? one : many);
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const ROW_COPY: Record<string, RowCopy> = {
  /* People */
  leave: { label: (n) => p(n, "leave request to approve", "leave requests to approve"), action: "All", href: (to) => to("approvals"), icon: TbCalendarOff, tone: "attendance", inline: "leave" },
  attendance: { label: (n) => p(n, "attendance correction to approve", "attendance corrections to approve"), action: "All", href: (to) => to("approvals"), icon: TbClockHour4, tone: "attendance", inline: "attendance" },
  reimbursements: { label: (n) => p(n, "reimbursement claim to review", "reimbursement claims to review"), action: "All", href: (to) => to("approvals"), icon: TbReceipt, tone: "payroll", inline: "reimbursements" },
  interviewsToday: { label: (n) => p(n, "interview today", "interviews today"), action: "Open", href: (to) => to("employees", "hiring"), icon: TbUserSearch, tone: "employees" },
  interviewFeedback: { label: (n) => p(n, "interview waiting for feedback", "interviews waiting for feedback"), action: "Add feedback", href: (to) => to("employees", "hiring"), icon: TbUserSearch, tone: "employees" },
  applicants: { label: (n) => p(n, "new applicant to screen", "new applicants to screen"), action: "Screen", href: (to) => to("employees", "hiring"), icon: TbUserPlus, tone: "employees" },
  offersUnsigned: { label: (n) => p(n, "offer letter or NDA not signed yet", "offer letters or NDAs not signed yet"), action: "Open", href: (to) => to("documents", "all"), icon: TbFileCertificate, tone: "documents" },
  documentRequests: { label: (n) => p(n, "document request still open", "document requests still open"), action: "Open", href: (to) => to("documents", "requests"), icon: TbFileText, tone: "documents" },
  joining: { label: (n) => p(n, "person joining in the next 7 days", "people joining in the next 7 days"), action: "Open", href: (to) => to("employees"), icon: TbMoodSmile, tone: "employees" },
  leaving: { label: (n) => p(n, "person leaving in the next 30 days", "people leaving in the next 30 days"), action: "Open", href: (to) => to("employees"), icon: TbRun, tone: "employees" },
  payroll: {
    label: (_n, row) => {
      const month = MONTHS[Number(row.meta?.month ?? 1) - 1] ?? "This month's";
      const status = row.meta?.status;
      return status === "processed" ? `${month} payroll is processed but not marked paid` : status === "draft" ? `${month} payroll is still a draft` : `${month} payroll hasn't been started`;
    },
    action: "Run payroll", href: (to) => to("payroll", "run"), icon: TbCash, tone: "payroll",
  },
  reviewsDue: { label: (n) => p(n, "manager review to write", "manager reviews to write"), action: "Write", href: (to) => to("performance", "reviews"), icon: TbChartBar, tone: "performance" },

  /* Sell */
  chats: { label: (n) => p(n, "website visitor waiting for a person", "website visitors waiting for a person"), action: "Answer", href: (to) => to("chatbot", "chats"), icon: TbMessageCircle, tone: "chatbot" },
  tickets: { label: (n) => p(n, "ticket assigned to you", "tickets assigned to you"), action: "Open", href: (to) => to("chatbot", "tickets"), icon: TbTicket, tone: "chatbot" },
  inbox: { label: (n) => p(n, "unread email in your Inbox", "unread emails in your Inbox"), action: "Open", href: (to) => to("inbox"), icon: TbInbox, tone: "inbox" },
  drafts: { label: (n) => p(n, "AI draft waiting for your approval", "AI drafts waiting for your approval"), action: "Review", href: (to) => to("outreach", "campaigns"), icon: TbSparkles, tone: "outreach" },
  followUps: { label: (n) => p(n, "follow-up due", "follow-ups due"), action: "See tasks", href: (to) => to("work", "tasks?scope=my"), icon: TbCheckbox, tone: "crm" },
  dealsPastClose: { label: (n) => p(n, "of your deals is past its close date", "of your deals are past their close date"), action: "Update", href: (to) => to("crm", "deals"), icon: TbCurrencyRupee, tone: "crm" },
  dealsQuiet: { label: (n) => p(n, "of your deals hasn't moved in 14 days", "of your deals haven't moved in 14 days"), action: "Update", href: (to) => to("crm", "deals"), icon: TbHourglass, tone: "crm" },
  newLeads: { label: (n) => p(n, "new lead assigned to you this week", "new leads assigned to you this week"), action: "Open", href: (to) => to("crm"), icon: TbTargetArrow, tone: "crm" },

  /* Deliver */
  clientRequests: { label: (n) => p(n, "client request waiting", "client requests waiting"), action: "Open", href: (to) => to("work", "changes"), icon: TbMessageCircle, tone: "work" },
  wonNoProject: { label: (n) => p(n, "won deal with no project yet", "won deals with no project yet"), action: "Start project", href: (to) => to("crm", "deals"), icon: TbBriefcase, tone: "work" },
  teamOverdue: { label: (n) => p(n, "overdue task in projects you own", "overdue tasks in projects you own"), action: "See projects", href: (to) => to("work", "projects"), icon: TbLayoutGrid, tone: "work" },
  overdue: { label: (n) => p(n, "of your tasks is overdue", "of your tasks are overdue"), action: "See tasks", href: (to) => to("work", "tasks?scope=my"), icon: TbCheckbox, tone: "work" },
  due: { label: (n) => p(n, "task due today", "tasks due today"), action: "See tasks", href: (to) => to("work", "tasks?scope=my"), icon: TbCheckbox, tone: "work" },
  blocked: { label: (n) => p(n, "of your tasks is blocked", "of your tasks are blocked"), action: "See tasks", href: (to) => to("work", "tasks?scope=my"), icon: TbLock, tone: "work" },
  sprintsEnding: { label: (n) => p(n, "sprint ends in the next 2 days", "sprints end in the next 2 days"), action: "Open", href: (to) => to("work", "sprints"), icon: TbGauge, tone: "work" },

  /* My day */
  sign: { label: (n) => p(n, "document waiting for your signature", "documents waiting for your signature"), action: "Sign", href: (to) => to("documents"), icon: TbFileCertificate, tone: "documents" },
  selfReview: { label: (n) => p(n, "self-review to write", "self-reviews to write"), action: "Write", href: (to) => to("performance", "reviews"), icon: TbChartBar, tone: "performance" },
  myRequests: {
    label: (n, row) => {
      const parts = [
        Number(row.meta?.leave) ? `${row.meta?.leave} leave` : "",
        Number(row.meta?.attendance) ? `${row.meta?.attendance} attendance` : "",
        Number(row.meta?.claims) ? `${row.meta?.claims} ${p(Number(row.meta?.claims), "claim", "claims")}` : "",
      ].filter(Boolean);
      return `${p(n, "of your requests is", "of your requests are")} waiting for a decision (${parts.join(", ")})`;
    },
    action: "Open", href: (to, row) => (Number(row.meta?.claims) && !Number(row.meta?.leave) ? to("payroll", "reimbursements") : to("leave", "requests")), icon: TbHourglass, tone: "attendance",
  },
};

const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const KPI_COPY: Record<string, { label: string; format?: (n: number) => string; href?: (to: HrefFor) => string }> = {
  inToday: { label: "In today", href: (to) => to("attendance", "logs") },
  onLeave: { label: "On leave", href: (to) => to("leave", "calendar") },
  headcount: { label: "People", href: (to) => to("employees") },
  openRoles: { label: "Open roles", href: (to) => to("employees", "hiring") },
  pipeline: { label: "Open pipeline", format: rupees, href: (to) => to("crm", "deals") },
  wonThisMonth: { label: "Deals won this month", href: (to) => to("crm", "deals") },
  leadsThisWeek: { label: "New leads this week", href: (to) => to("crm") },
  chatsToday: { label: "Website chats today", href: (to) => to("chatbot", "chats") },
  activeProjects: { label: "Active projects", href: (to) => to("work", "projects") },
  doneThisWeek: { label: "Tasks you finished this week", href: (to) => to("work", "tasks?scope=my") },
  teamOverdue: { label: "Overdue in your projects", href: (to) => to("work", "projects") },
  openRequests: { label: "Open client requests", href: (to) => to("work", "changes") },
  openTasks: { label: "Your open tasks", href: (to) => to("work", "tasks?scope=my") },
};

export interface Shortcut {
  label: string;
  module: string;
  rest?: string;
  permissions: string[];
}

/** The pages each job opens most, so they're one click from Home instead of a hunt through the sidebar. */
export const SHORTCUTS: Record<Exclude<HomeTab, "overview">, Shortcut[]> = {
  people: [
    { label: "Employees", module: "employees", permissions: ["people:read"] },
    { label: "Hiring", module: "employees", rest: "hiring", permissions: ["employees:write"] },
    { label: "Attendance logs", module: "attendance", rest: "logs", permissions: ["attendance:write", "employees:read"] },
    { label: "Leave calendar", module: "leave", rest: "calendar", permissions: ["leave:read"] },
    { label: "Run payroll", module: "payroll", rest: "run", permissions: ["payroll:write"] },
    { label: "Documents", module: "documents", rest: "all", permissions: ["documents:write"] },
    { label: "Review cycles", module: "performance", rest: "cycles", permissions: ["performance:write"] },
  ],
  sell: [
    { label: "Leads", module: "crm", permissions: ["crm:read"] },
    { label: "Deals", module: "crm", rest: "deals", permissions: ["crm:read"] },
    { label: "Campaigns", module: "outreach", rest: "campaigns", permissions: ["outreach:read"] },
    { label: "Inbox", module: "inbox", permissions: ["inbox:read"] },
    { label: "Live chats", module: "chatbot", rest: "chats", permissions: ["chatbot:read"] },
    { label: "CRM reports", module: "crm", rest: "reports", permissions: ["crm:read"] },
  ],
  deliver: [
    { label: "Projects", module: "work", rest: "projects", permissions: ["work:read"] },
    { label: "My tasks", module: "work", rest: "tasks?scope=my", permissions: ["work:read"] },
    { label: "Sprints", module: "work", rest: "sprints", permissions: ["work:read"] },
    { label: "Weekly plan", module: "work", rest: "plan", permissions: ["work:read"] },
    { label: "Client requests", module: "work", rest: "changes", permissions: ["work:read"] },
    { label: "Docs", module: "pages", permissions: ["pages:read"] },
  ],
  me: [
    { label: "My tasks", module: "work", rest: "tasks?scope=my", permissions: ["work:read"] },
    { label: "My attendance", module: "attendance", rest: "my", permissions: ["attendance:read"] },
    { label: "Request leave", module: "leave", rest: "requests", permissions: ["leave:read"] },
    { label: "Payslips", module: "payroll", rest: "payslips", permissions: ["payslips:read"] },
    { label: "My documents", module: "documents", permissions: ["documents:read"] },
    { label: "Chat", module: "chat", permissions: ["chat:read"] },
  ],
};

/** Which module a shortcut or row belongs to, for the workspace's on/off switches. */
const SHORTCUT_PARENT: Record<string, string> = { leave: "attendance", documents: "employees" };

export function shortcutsFor(tab: Exclude<HomeTab, "overview">, has: (...p: string[]) => boolean, disabled: string[]): Shortcut[] {
  return SHORTCUTS[tab].filter((s) => has(...s.permissions) && !disabled.includes(SHORTCUT_PARENT[s.module] ?? s.module));
}

/* ------------------------------------------------------------------ */

function InlineItems({ row, kind, onDecided }: { row: DeskRow; kind: NonNullable<RowCopy["inline"]>; onDecided: (id: string) => void }) {
  const confirm = useConfirm();
  const [busy, setBusy] = useState<string | null>(null);

  const decide = async (item: DeskItem, approve: boolean) => {
    if (!approve && !(await confirm({ title: `Reject ${item.title}'s request?`, description: "They will see it as rejected.", confirmLabel: "Reject", destructive: true }))) return;
    setBusy(item.id);
    try {
      if (kind === "leave") {
        await apiFetch(`/leave/requests/${item.id}/action`, { method: "PUT", body: JSON.stringify({ status: approve ? "Approved" : "Rejected" }) });
      } else if (kind === "attendance") {
        await apiFetch(`/attendance/requests/${item.id}`, { method: "PUT", body: JSON.stringify({ status: approve ? "Approved" : "Rejected" }) });
      } else {
        // Same default as the Approvals page and Payroll: approved claims are paid with the next payslip.
        await apiFetch(`/reimbursements/admin/${item.id}/${approve ? "approve" : "reject"}`, { method: "POST", body: JSON.stringify(approve ? { payout: "payslip" } : {}) });
      }
      track("home_inline_action", { kind, decision: approve ? "approve" : "reject" });
      approvalsChanged();
      toast.success(approve ? "Approved" : "Rejected");
      onDecided(item.id);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "That did not go through. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <ul className="mb-2 ml-[5.25rem] mr-5 space-y-1">
      {(row.items ?? []).map((item) => (
        <li key={item.id} className="flex items-center gap-3 rounded-lg bg-foreground/[0.025] px-3 py-1.5 text-sm" data-testid={`inline-${kind}`}>
          <span className="min-w-0 flex-1 truncate">
            <span className="font-medium text-foreground">{item.title}</span>
            {item.subtitle && <span className="text-muted-foreground">{` · ${item.subtitle}`}</span>}
          </span>
          <button
            onClick={() => decide(item, true)}
            disabled={busy !== null}
            className="inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            <TbCheck size={13} /> {busy === item.id ? "Saving…" : "Approve"}
          </button>
          <button
            onClick={() => decide(item, false)}
            disabled={busy !== null}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground/80 hover:bg-muted disabled:opacity-60"
          >
            <TbX size={13} /> Reject
          </button>
        </li>
      ))}
    </ul>
  );
}

function PreviewItems({ row }: { row: DeskRow }) {
  if (!row.items?.length) return null;
  return (
    <p className="-mt-1 mb-2 ml-[5.25rem] mr-5 truncate text-xs text-muted-foreground">
      {row.items.map((item) => [item.title, item.subtitle].filter(Boolean).join(" · ")).join("   ·   ")}
    </p>
  );
}

const EMPTY_COPY: Record<Exclude<HomeTab, "overview">, string> = {
  people: "No approvals, interviews, joiners or payroll runs are waiting for you.",
  sell: "No visitors, replies, drafts or stale deals are waiting for you.",
  deliver: "No client requests, overdue or blocked tasks are waiting for you.",
  me: "Nothing is overdue, waiting for your signature or pending a decision.",
};

export function ProfileDesk({
  tab, desk, loading, error, onRetry, hrefFor, shortcuts,
}: {
  tab: Exclude<HomeTab, "overview">;
  desk: Desk | null;
  loading: boolean;
  error: string;
  onRetry: () => void;
  hrefFor: HrefFor;
  shortcuts: Shortcut[];
}) {
  // Rows decided inline disappear at once; the next load brings the true counts.
  const [decided, setDecided] = useState<Record<string, string[]>>({});
  const rows = (desk?.tab === tab ? desk.rows : [])
    .map((row) => {
      const gone = decided[row.key] ?? [];
      if (!gone.length) return row;
      return { ...row, count: Math.max(0, row.count - gone.length), items: row.items?.filter((i) => !gone.includes(i.id)) };
    })
    .filter((row) => row.count > 0 && ROW_COPY[row.key]);
  const kpis = (desk?.tab === tab ? desk.kpis : []).filter((k) => KPI_COPY[k.key]);

  return (
    <div className="space-y-4">
      <Card title="Needs you" icon={<TbChecklist size={15} />} testId="desk-needs-you">
        {loading && !desk ? (
          <SkeletonRows rows={4} />
        ) : error && !desk ? (
          <div className="flex items-center justify-between gap-3 px-5 py-5 text-sm">
            <span className="text-red-600 dark:text-red-300">{error}</span>
            <button onClick={onRetry} className="rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">Try again</button>
          </div>
        ) : rows.length === 0 ? (
          <div className="flex items-center gap-3 px-5 py-6" data-testid="all-caught-up">
            <TbCircleCheck size={22} className="shrink-0 text-emerald-500" />
            <div>
              <p className="text-sm font-medium text-foreground">You are all caught up.</p>
              <p className="text-xs text-muted-foreground">{EMPTY_COPY[tab]}</p>
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {rows.map((row) => {
              const copy = ROW_COPY[row.key];
              const Icon = copy.icon;
              const tone = moduleTone(copy.tone);
              const urgent = row.key === "payroll" || row.key === "chats";
              return (
                <li key={row.key} data-testid={`desk-row-${row.key}`}>
                  <Link
                    href={copy.href(hrefFor, row)}
                    prefetch={false}
                    onClick={() => track("home_attention_clicked", { row: row.key, tab })}
                    className="group flex items-center gap-3 px-5 py-3 transition-colors hover:bg-foreground/[0.03]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: `${tone}1f`, color: tone }}>
                      <Icon size={17} />
                    </span>
                    <span className={cn("w-9 shrink-0 text-lg font-semibold tabular-nums", urgent ? "text-amber-600 dark:text-amber-300" : "text-foreground")}>
                      {row.key === "payroll" ? "●" : row.count > 99 ? "99+" : row.count}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm text-foreground/90">{copy.label(row.count, row)}</span>
                    <span className="hidden shrink-0 items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-foreground sm:inline-flex">
                      {copy.action} <TbArrowRight size={13} />
                    </span>
                  </Link>
                  {copy.inline && row.items?.length ? (
                    <InlineItems row={row} kind={copy.inline} onDecided={(id) => setDecided((d) => ({ ...d, [row.key]: [...(d[row.key] ?? []), id] }))} />
                  ) : (
                    <PreviewItems row={row} />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {(kpis.length > 0 || shortcuts.length > 0) && (
        <div className="grid gap-4 lg:grid-cols-5">
          {kpis.length > 0 && (
            <Card title="At a glance" icon={<TbGauge size={15} />} className="lg:col-span-2" testId="desk-glance">
              <div className={cn("grid divide-border", kpis.length > 1 ? "grid-cols-2 divide-x" : "grid-cols-1")}>
                {kpis.map((k, i) => {
                  const copy = KPI_COPY[k.key];
                  const body = (
                    <>
                      <p className="text-xl font-semibold tabular-nums text-foreground">{copy.format ? copy.format(k.value) : k.value.toLocaleString("en-IN")}</p>
                      <p className="text-xs text-muted-foreground">{copy.label}</p>
                    </>
                  );
                  const cls = cn("block px-5 py-4", i >= 2 && "border-t border-border", "hover:bg-foreground/[0.03]");
                  return copy.href ? (
                    <Link key={k.key} href={copy.href(hrefFor)} prefetch={false} className={cls}>{body}</Link>
                  ) : (
                    <div key={k.key} className={cls}>{body}</div>
                  );
                })}
              </div>
            </Card>
          )}
          {shortcuts.length > 0 && (
            <Card title="Shortcuts" icon={<TbUsers size={15} />} className={kpis.length > 0 ? "lg:col-span-3" : "lg:col-span-5"} testId="desk-shortcuts">
              <div className="grid gap-2 p-4 sm:grid-cols-2 xl:grid-cols-3">
                {shortcuts.map((s) => (
                  <Link
                    key={s.label}
                    href={hrefFor(s.module, s.rest)}
                    prefetch={false}
                    onClick={() => track("home_shortcut", { tab, shortcut: s.label })}
                    className="group flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-card/50 px-3 py-2.5 text-sm font-medium text-foreground/90 transition-colors hover:border-foreground/15 hover:bg-card"
                  >
                    {s.label}
                    <TbArrowRight size={14} className="text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
