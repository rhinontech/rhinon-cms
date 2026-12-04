import { Op, type WhereOptions } from "sequelize";
import {
  Attendance,
  AttendancePolicy,
  AttendanceRequest,
  Campaign,
  Candidate,
  ChatConversation,
  Chatbot,
  ChatbotTicket,
  ClientRequest,
  Deal,
  Document,
  InboxEmail,
  Interview,
  JobOpening,
  Lead,
  LeaveBalance,
  LeaveRequest,
  LeaveType,
  Meeting,
  Organization,
  Payroll,
  Payslip,
  Project,
  ReimbursementClaim,
  ReviewCycle,
  ReviewSubmission,
  Sprint,
  Task,
  User,
} from "../models";
import { hasPermission, type AuthRequest } from "../middleware/authenticate";
import { mergeWhere, projectScopedWhere, projectVisibilityWhere } from "./workAccess";
import { mailboxesFor, ownerVariants } from "./userMailboxes";
import { notBounceNoticeWhere } from "./bounceReport";
import { planState } from "./usage";
import { scopeToOwner } from "./crmScope";
import { moduleOn, type HomeTab, type Profile } from "../config/profiles";
import { availableTabs, resolveTab, savedHomeTab, workspaceContext, type WorkspaceContext } from "./homeTabs";

/**
 * What the Home screen shows one person: the work waiting for them, their day,
 * and — for a new workspace's owner — the setup checklist.
 *
 * Home opens on a tab: Overview (owners: everything across the profiles that
 * are on), My day (everyone), or one per profile — Sell, Deliver, People —
 * each with its own "Needs you" rows and a few numbers. Only the open tab's
 * queries run, because production serves every workspace from one process.
 * Modules the workspace switched off are never queried.
 *
 * Every number is filtered by what this person may see (the same permissions
 * the module screens use), and every query is independent: one failing source
 * leaves its row out instead of breaking the whole screen.
 */

/** A date as YYYY-MM-DD in India, where "today" starts at midnight IST like the rest of the product. */
function istDateKey(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(date);
}

/** Attendance rows are keyed by the UTC date (routes/attendance.ts), so team counts must use the same key. */
function attendanceDateKey(date = new Date()): string {
  return date.toISOString().split("T")[0];
}

/** Runs a query and swallows its failure, so one broken source can't blank the screen. */
async function safe<T>(label: string, run: () => Promise<T>): Promise<T | undefined> {
  try {
    return await run();
  } catch (err) {
    console.error(`[Home] ${label} failed:`, err instanceof Error ? err.message : err);
    return undefined;
  }
}

export const canApproveLeave = (req: AuthRequest) => hasPermission(req, "leave:write");
/** Mirrors canViewTeamAttendance in routes/attendance.ts, which guards PUT /attendance/requests/:id. */
export const canApproveAttendance = (req: AuthRequest) => hasPermission(req, "attendance:write", "employees:read");
export const canApproveReimbursements = (req: AuthRequest) => hasPermission(req, "payroll:write");

export interface ApprovalCounts {
  leave?: number;
  attendance?: number;
  reimbursements?: number;
  total: number;
}

/** Approvals for modules the workspace switched off aren't counted: nobody can reach their screens. */
const approvalModulesOn = (disabled?: Set<string>) => ({
  leave: !disabled || moduleOn(disabled, "leave"),
  attendance: !disabled || moduleOn(disabled, "attendance"),
  reimbursements: !disabled || moduleOn(disabled, "payroll"),
});

export async function approvalCounts(req: AuthRequest, disabled?: Set<string>): Promise<ApprovalCounts> {
  const on = approvalModulesOn(disabled);
  const [leave, attendance, reimbursements] = await Promise.all([
    on.leave && canApproveLeave(req) ? safe("leave approvals", () => LeaveRequest.count({ where: { status: "Pending" } })) : undefined,
    on.attendance && canApproveAttendance(req) ? safe("attendance approvals", () => AttendanceRequest.count({ where: { status: "Pending" } })) : undefined,
    on.reimbursements && canApproveReimbursements(req) ? safe("reimbursement approvals", () => ReimbursementClaim.count({ where: { status: "pending" } })) : undefined,
  ]);
  return { leave, attendance, reimbursements, total: (leave ?? 0) + (attendance ?? 0) + (reimbursements ?? 0) };
}

/** Everything waiting for a decision, oldest first, for the Approvals screen. */
export async function pendingApprovals(req: AuthRequest, disabled?: Set<string>) {
  const on = approvalModulesOn(disabled);
  const [leave, attendance, reimbursements] = await Promise.all([
    on.leave && canApproveLeave(req)
      ? safe("leave list", async () => {
          const rows = await LeaveRequest.findAll({
            where: { status: "Pending" },
            include: [
              { model: User, as: "user", attributes: ["fullName", "department"] },
              { model: LeaveType, as: "leaveType", attributes: ["name", "color"] },
            ],
            order: [["createdAt", "ASC"]],
            limit: 50,
          });
          return rows.map((r) => {
            const row = r.toJSON() as LeaveRequest & { user?: { fullName: string; department: string | null }; leaveType?: { name: string; color: string | null } };
            return {
              id: row.id,
              person: row.user?.fullName ?? "Someone",
              department: row.user?.department ?? null,
              leaveType: row.leaveType?.name ?? "Leave",
              startDate: row.startDate,
              endDate: row.endDate,
              days: row.days,
              reason: row.reason ?? null,
              requestedAt: row.createdAt,
            };
          });
        })
      : undefined,
    on.attendance && canApproveAttendance(req)
      ? safe("attendance list", async () => {
          const rows = await AttendanceRequest.findAll({
            where: { status: "Pending" },
            include: [{ model: User, as: "user", attributes: ["fullName"] }],
            order: [["createdAt", "ASC"]],
            limit: 50,
          });
          return rows.map((r) => {
            const row = r.toJSON() as AttendanceRequest & { user?: { fullName: string }; createdAt?: Date };
            return {
              id: row.id,
              person: row.user?.fullName ?? "Someone",
              type: row.type,
              date: row.date,
              requestedTime: row.requestedTime ?? null,
              reason: row.reason ?? null,
              requestedAt: row.createdAt,
            };
          });
        })
      : undefined,
    on.reimbursements && canApproveReimbursements(req)
      ? safe("reimbursement list", async () => {
          const rows = await ReimbursementClaim.findAll({
            where: { status: "pending" },
            include: [{ model: User, as: "employee", attributes: ["fullName", "department"] }],
            order: [["createdAt", "ASC"]],
            limit: 50,
          });
          return rows.map((r) => {
            const row = r.toJSON() as ReimbursementClaim & { employee?: { fullName: string; department: string | null } };
            return {
              id: row.id,
              person: row.employee?.fullName ?? "Someone",
              category: row.category,
              description: row.description,
              amount: Number(row.amount),
              expenseMonth: row.expenseMonth,
              expenseYear: row.expenseYear,
              requestedAt: row.createdAt,
            };
          });
        })
      : undefined,
  ]);
  return { leave, attendance, reimbursements };
}

export interface DeskItem {
  id: string;
  title: string;
  subtitle?: string | null;
  at?: string | null;
}

/** One "Needs you" row on a profile tab. The client owns the words and the link; the server owns the numbers. */
export interface DeskRow {
  key: string;
  count: number;
  items?: DeskItem[];
  meta?: Record<string, string | number | null>;
}

export interface DeskKpi {
  key: string;
  value: number;
}

export interface Desk {
  tab: Exclude<HomeTab, "overview">;
  rows: DeskRow[];
  kpis: DeskKpi[];
  latestPayslip?: { id: string; month: number; year: number } | null;
}

export interface HomeSummary {
  tabs: { available: HomeTab[]; current: HomeTab };
  attention: {
    leaveApprovals?: number;
    attendanceApprovals?: number;
    reimbursementApprovals?: number;
    inboxUnread?: number;
    chatsWaiting?: number;
    ticketsAssigned?: number;
    tasksDueToday?: number;
    tasksOverdue?: number;
    dealsPastClose?: number;
    documentsToSign?: number;
  };
  today: {
    tasks: Array<{ id: string; title: string; dueDate: string | null; projectId: string | null; status: string }>;
    meetings: Array<{ id: string; summary: string; startTime: Date; endTime: Date; meetLink: string | null }>;
    leaveBalance: number | null;
    workSchedule: string | null;
  };
  launcher: Record<string, number | undefined>;
  pulse: { inToday: number; onLeaveToday: number; people: number } | null;
  setup: {
    goal: "sell" | "deliver" | "team" | null;
    profiles: Profile[] | null;
    teamSize: string | null;
    completedAt: string | null;
    skippedAt: string | null;
    dismissed: boolean;
    chatbotAllowed: boolean;
    steps: Record<SetupStepKey, boolean>;
  } | null;
  desk: Desk | null;
}

type SetupStepKey =
  | "verifyEmail" | "inviteTeam" | "importContacts" | "firstCampaign" | "firstProject" | "installChatbot" | "leaveTypes"
  | "importPeople" | "workRules" | "salarySetup" | "sharePortal";

const DAY = 24 * 60 * 60 * 1000;

/** Everything a desk builder needs about "now" and about this person. */
interface Ctx {
  req: AuthRequest;
  can: (...perms: string[]) => boolean;
  on: (moduleKey: string) => boolean;
  todayIst: string;
  startOfDay: Date;
  endOfDay: Date;
  myOpenTaskWhere: Record<string, unknown> | null;
}

const row = (key: string, count: number | undefined, extra: Omit<DeskRow, "key" | "count"> = {}): DeskRow | null =>
  count && count > 0 ? { key, count, ...extra } : null;
const rows = (list: Array<DeskRow | null | undefined>): DeskRow[] => list.filter((r): r is DeskRow => !!r);
const kpi = (key: string, value: number | undefined | null): DeskKpi | null => (value === undefined || value === null ? null : { key, value });
const kpis = (list: Array<DeskKpi | null>): DeskKpi[] => list.filter((k): k is DeskKpi => !!k);

const dateKeyIn = (days: number, from: string) => istDateKey(new Date(new Date(`${from}T12:00:00+05:30`).getTime() + days * DAY));
const shortDate = (d: string | Date) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(d));
const timeOf = (d: Date) => new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(d);

/* ---------------------------- shared counts ---------------------------- */

async function inboxUnreadFor(ctx: Ctx) {
  if (!ctx.on("inbox") || !ctx.can("inbox:read")) return undefined;
  const me = ctx.req.user!;
  return safe("inbox unread", async () => {
    const mailboxes = await mailboxesFor({ id: me.userId, companyEmail: me.companyEmail, fullName: me.fullName, emailDomain: me.emailDomain });
    if (!mailboxes.length) return 0;
    const variants = ownerVariants(mailboxes);
    return InboxEmail.count({
      where: {
        [Op.and]: [
          { ownerEmail: variants.length > 1 ? { [Op.in]: variants } : variants[0], isInternal: false, folder: "inbox", isRead: false },
          notBounceNoticeWhere,
        ],
      },
    });
  });
}

const chatsWaitingFor = (ctx: Ctx) =>
  ctx.on("chatbot") && ctx.can("chatbot:read")
    ? safe("chats waiting", () =>
        ChatConversation.count({ where: { status: "open", mode: "human", unreadCount: { [Op.gt]: 0 }, visitorId: { [Op.notLike]: "admin-test-%" } } })
      )
    : Promise.resolve(undefined);

const ticketsAssignedFor = (ctx: Ctx) =>
  ctx.on("chatbot") && ctx.can("chatbot:read")
    ? safe("tickets assigned", () => ChatbotTicket.count({ where: { assignedUserId: ctx.req.user!.userId, status: { [Op.in]: ["open", "pending"] } } }))
    : Promise.resolve(undefined);

const chatsTodayFor = (ctx: Ctx) =>
  ctx.on("chatbot") && ctx.can("chatbot:read")
    ? safe("chats today", () => ChatConversation.count({ where: { createdAt: { [Op.gte]: ctx.startOfDay }, visitorId: { [Op.notLike]: "admin-test-%" } } }))
    : Promise.resolve(undefined);

const myTasksDueFor = (ctx: Ctx, when: "today" | "overdue") =>
  ctx.myOpenTaskWhere
    ? safe(`tasks ${when}`, () =>
        Task.count({ where: mergeWhere(ctx.myOpenTaskWhere!, { dueDate: when === "today" ? ctx.todayIst : { [Op.lt]: ctx.todayIst } }) })
      )
    : Promise.resolve(undefined);

const documentsToSignFor = (ctx: Ctx) =>
  ctx.on("employees") && ctx.can("documents:read")
    ? safe("documents to sign", () =>
        Document.count({
          where: { employeeId: ctx.req.user!.userId, signingToken: { [Op.ne]: null }, signedAt: null, signingTokenExpiry: { [Op.gt]: new Date() } },
        })
      )
    : Promise.resolve(undefined);

const dealsPastCloseFor = (ctx: Ctx) =>
  ctx.on("crm") && ctx.can("crm:read")
    ? safe("deals past close", () => Deal.count({ where: { status: "Open", ownerId: ctx.req.user!.userId, expectedCloseDate: { [Op.lt]: ctx.todayIst } } }))
    : Promise.resolve(undefined);

const teamViewerFor = (ctx: Ctx) => ctx.on("attendance") && canApproveAttendance(ctx.req);

const inTodayFor = (ctx: Ctx) =>
  teamViewerFor(ctx)
    ? safe("in today", () => {
        // The model types clockIn as never-null, but a row exists before anyone clocks in.
        const clockedInToday: WhereOptions = { date: attendanceDateKey(), clockIn: { [Op.ne]: null } };
        return Attendance.count({ where: clockedInToday });
      })
    : Promise.resolve(undefined);

const onLeaveTodayFor = (ctx: Ctx) =>
  teamViewerFor(ctx)
    ? safe("on leave today", () =>
        LeaveRequest.count({ where: { status: "Approved", startDate: { [Op.lte]: ctx.todayIst }, endDate: { [Op.gte]: ctx.todayIst } } })
      )
    : Promise.resolve(undefined);

const headcountFor = (ctx: Ctx) =>
  ctx.on("employees") && ctx.can("people:read")
    ? safe("people", () => User.count({ where: { status: "active", userType: "internal" } }))
    : Promise.resolve(undefined);

/** A CRM count obeys the CRM list scope (own + unassigned without crm:viewAll). */
function crmWhere(ctx: Ctx, where: Record<string, unknown>): Record<string, unknown> {
  const scoped = { ...where };
  scopeToOwner(ctx.req, scoped);
  return scoped;
}

/* ------------------------------- People -------------------------------- */

async function peopleDesk(ctx: Ctx, disabled: Set<string>): Promise<Desk> {
  const { can, on, todayIst, startOfDay, endOfDay } = ctx;
  const hiring = on("employees") && can("employees:write");
  const docsAdmin = on("employees") && can("documents:write");
  const now = new Date();
  const istDay = Number(todayIst.slice(8, 10));
  const istMonth = Number(todayIst.slice(5, 7));
  const istYear = Number(todayIst.slice(0, 4));
  // From the 20th, this month's run is what matters; before that, last month's.
  const payMonth = istDay >= 20 ? istMonth : istMonth === 1 ? 12 : istMonth - 1;
  const payYear = istDay >= 20 || istMonth > 1 ? istYear : istYear - 1;

  const [
    approvals, pending, interviewsToday, feedbackDue, applicants, offersUnsigned, docRequests,
    joining, leaving, payroll, reviewsDue, inToday, onLeave, headcount, openRoles,
  ] = await Promise.all([
    approvalCounts(ctx.req, disabled),
    pendingApprovals(ctx.req, disabled),
    hiring
      ? safe("interviews today", () =>
          Interview.findAll({
            where: { status: "scheduled", scheduledAt: { [Op.gte]: startOfDay, [Op.lt]: endOfDay } },
            include: [{ model: Candidate, as: "candidate", attributes: ["id", "fullName"], include: [{ model: JobOpening, as: "opening", attributes: ["title"] }] }],
            order: [["scheduledAt", "ASC"]],
            limit: 20,
          })
        )
      : undefined,
    hiring
      ? safe("interview feedback", () =>
          Interview.count({ where: { status: "scheduled", feedbackAt: null, scheduledAt: { [Op.lt]: new Date(now.getTime() - 2 * 60 * 60 * 1000) } } })
        )
      : undefined,
    hiring ? safe("new applicants", () => Candidate.count({ where: { stage: "applied" } })) : undefined,
    docsAdmin
      ? safe("offers unsigned", () =>
          Document.count({ where: { category: { [Op.in]: ["offer_letter", "nda"] }, signingToken: { [Op.ne]: null }, signedAt: null } })
        )
      : undefined,
    docsAdmin ? safe("document requests", () => Document.count({ where: { isRequest: true } })) : undefined,
    on("employees") && can("people:read")
      ? safe("joining soon", () =>
          User.findAll({
            where: { id: { [Op.ne]: ctx.req.user!.userId }, status: "active", userType: "internal", joiningDate: { [Op.gte]: todayIst, [Op.lte]: dateKeyIn(7, todayIst) } },
            attributes: ["id", "fullName", "joiningDate", "roleTitle"],
            order: [["joiningDate", "ASC"]],
            limit: 10,
          })
        )
      : undefined,
    on("employees") && can("people:read")
      ? safe("leaving soon", () =>
          User.findAll({
            where: { userType: "internal", exitDate: { [Op.gte]: todayIst, [Op.lte]: dateKeyIn(30, todayIst) } },
            attributes: ["id", "fullName", "exitDate"],
            order: [["exitDate", "ASC"]],
            limit: 10,
          })
        )
      : undefined,
    on("payroll") && can("payroll:write")
      ? safe("payroll status", async () => {
          // A workspace that has never run payroll isn't nagged about it.
          if ((await Payroll.count()) === 0) return null;
          const run = await Payroll.findOne({ where: { month: payMonth, year: payYear }, attributes: ["id", "status"] });
          return run?.status === "paid" ? null : { status: run?.status ?? "not_started" };
        })
      : undefined,
    on("performance") && can("performance:read")
      ? safe("manager reviews", () =>
          ReviewSubmission.count({
            where: { reviewerId: ctx.req.user!.userId, type: "manager", status: "pending" },
            include: [{ model: ReviewCycle, as: "cycle", attributes: [], where: { status: "active" } }],
          })
        )
      : undefined,
    inTodayFor(ctx),
    onLeaveTodayFor(ctx),
    headcountFor(ctx),
    hiring ? safe("open roles", () => JobOpening.count({ where: { status: "open" } })) : undefined,
  ]);

  const leaveItems: DeskItem[] = (pending.leave ?? []).slice(0, 3).map((r) => ({
    id: r.id,
    title: r.person,
    subtitle: `${r.leaveType} · ${r.days} ${Number(r.days) === 1 ? "day" : "days"} · ${shortDate(r.startDate)}`,
  }));
  const attendanceItems: DeskItem[] = (pending.attendance ?? []).slice(0, 3).map((r) => ({
    id: r.id,
    title: r.person,
    subtitle: `${String(r.type).replace(/_/g, " ")} · ${shortDate(r.date)}`,
  }));
  const claimItems: DeskItem[] = (pending.reimbursements ?? []).slice(0, 3).map((r) => ({
    id: r.id,
    title: r.person,
    subtitle: `${r.category} · ₹${Math.round(r.amount).toLocaleString("en-IN")}`,
  }));
  const interviewItems: DeskItem[] = (interviewsToday ?? []).slice(0, 3).map((i) => {
    const c = (i as unknown as { candidate?: { fullName: string; opening?: { title: string } } }).candidate;
    return { id: i.id, title: c?.fullName ?? "Candidate", subtitle: [c?.opening?.title, i.roundName, timeOf(i.scheduledAt)].filter(Boolean).join(" · ") };
  });

  return {
    tab: "people",
    rows: rows([
      row("leave", approvals.leave, { items: leaveItems }),
      row("attendance", approvals.attendance, { items: attendanceItems }),
      row("reimbursements", approvals.reimbursements, { items: claimItems }),
      row("interviewsToday", interviewsToday?.length, { items: interviewItems }),
      row("interviewFeedback", feedbackDue),
      row("applicants", applicants),
      row("offersUnsigned", offersUnsigned),
      row("documentRequests", docRequests),
      row("joining", joining?.length, {
        items: (joining ?? []).slice(0, 3).map((u) => ({ id: u.id, title: u.fullName, subtitle: [u.roleTitle, `joins ${shortDate(u.joiningDate)}`].filter(Boolean).join(" · ") })),
      }),
      row("leaving", leaving?.length, {
        items: (leaving ?? []).slice(0, 3).map((u) => ({ id: u.id, title: u.fullName, subtitle: `last day ${shortDate(u.exitDate as Date)}` })),
      }),
      payroll ? { key: "payroll", count: 1, meta: { month: payMonth, year: payYear, status: payroll.status } } : null,
      row("reviewsDue", reviewsDue),
    ]),
    kpis: kpis([kpi("inToday", inToday), kpi("onLeave", onLeave), kpi("headcount", headcount), kpi("openRoles", openRoles)]),
  };
}

/* -------------------------------- Sell --------------------------------- */

async function sellDesk(ctx: Ctx): Promise<Desk> {
  const { can, on, todayIst, startOfDay } = ctx;
  const me = ctx.req.user!.userId;
  const crm = on("crm") && can("crm:read");
  const weekAgo = new Date(Date.now() - 7 * DAY);
  const monthStart = new Date(`${todayIst.slice(0, 7)}-01T00:00:00+05:30`);

  const [chats, tickets, inbox, drafts, followUps, pastClose, quiet, newLeads, pipeline, wonThisMonth, leadsThisWeek, chatsToday] = await Promise.all([
    chatsWaitingFor(ctx),
    ticketsAssignedFor(ctx),
    inboxUnreadFor(ctx),
    on("outreach") && can("outreach:write")
      ? safe("drafts to approve", () =>
          Lead.count({ where: { aiDraft: { [Op.ne]: null }, draftApproved: false, status: { [Op.notIn]: ["Emailed", "Replied", "Bounced", "Unsubscribed", "Interested"] } } })
        )
      : undefined,
    crm && ctx.myOpenTaskWhere
      ? safe("follow-ups due", () =>
          Task.count({
            where: mergeWhere(ctx.myOpenTaskWhere!, { dueDate: { [Op.lte]: todayIst }, [Op.or]: [{ leadId: { [Op.ne]: null } }, { dealId: { [Op.ne]: null } }] }),
          })
        )
      : undefined,
    dealsPastCloseFor(ctx),
    crm
      ? safe("quiet deals", () => Deal.count({ where: { status: "Open", ownerId: me, updatedAt: { [Op.lt]: new Date(Date.now() - 14 * DAY) } } }))
      : undefined,
    crm
      ? safe("new leads", () => Lead.count({ where: { ownerId: me, lifecycleStage: "New", addedAt: { [Op.gte]: weekAgo } } }))
      : undefined,
    crm ? safe("pipeline value", async () => Number((await Deal.sum("value", { where: crmWhere(ctx, { status: "Open" }) })) ?? 0)) : undefined,
    crm ? safe("won this month", () => Deal.count({ where: crmWhere(ctx, { status: "Won", closedAt: { [Op.gte]: monthStart } }) })) : undefined,
    crm ? safe("leads this week", () => Lead.count({ where: crmWhere(ctx, { addedAt: { [Op.gte]: weekAgo } }) })) : undefined,
    chatsTodayFor(ctx),
  ]);
  void startOfDay;

  return {
    tab: "sell",
    rows: rows([
      row("chats", chats),
      row("tickets", tickets),
      row("inbox", inbox),
      row("drafts", drafts),
      row("followUps", followUps),
      row("dealsPastClose", pastClose),
      row("dealsQuiet", quiet),
      row("newLeads", newLeads),
    ]),
    kpis: kpis([kpi("pipeline", pipeline), kpi("wonThisMonth", wonThisMonth), kpi("leadsThisWeek", leadsThisWeek), kpi("chatsToday", chatsToday)]),
  };
}

/* ------------------------------- Deliver ------------------------------- */

async function deliverDesk(ctx: Ctx): Promise<Desk> {
  const { can, on, todayIst } = ctx;
  const req = ctx.req;
  const me = req.user!.userId;
  const work = on("work") && can("work:read");
  const scoped = work ? await projectScopedWhere(req) : {};
  const weekStart = new Date(Date.now() - 7 * DAY);

  const [requests, wonNoProject, teamOverdue, mineOverdue, mineDue, blocked, sprintsEnding, activeProjects, doneThisWeek] = await Promise.all([
    work
      ? safe("client requests", () =>
          ClientRequest.findAll({
            where: mergeWhere({ status: "Open", convertedTaskId: null }, scoped),
            attributes: ["id", "title", "projectId", "createdAt"],
            include: [{ model: Project, as: "project", attributes: ["name"] }],
            order: [["createdAt", "ASC"]],
            limit: 50,
          })
        )
      : undefined,
    on("crm") && can("crm:read") && can("work:write")
      ? safe("won deals without a project", async () => {
          const won = await Deal.findAll({
            where: crmWhere(ctx, { status: "Won", closedAt: { [Op.gte]: new Date(Date.now() - 90 * DAY) } }),
            attributes: ["id", "title", "value"],
            order: [["closedAt", "DESC"]],
            limit: 50,
          });
          if (!won.length) return [];
          const started = await Project.findAll({ where: { dealId: { [Op.in]: won.map((d) => d.id) } }, attributes: ["dealId"] });
          const taken = new Set(started.map((p) => p.dealId));
          return won.filter((d) => !taken.has(d.id));
        })
      : undefined,
    work && can("work:write")
      ? safe("team overdue", async () => {
          const owned = await Project.findAll({ where: { ownerId: me, status: "Active" }, attributes: ["id"] });
          if (!owned.length) return 0;
          return Task.count({ where: { projectId: { [Op.in]: owned.map((p) => p.id) }, status: { [Op.ne]: "Done" }, dueDate: { [Op.lt]: todayIst } } });
        })
      : undefined,
    myTasksDueFor(ctx, "overdue"),
    myTasksDueFor(ctx, "today"),
    ctx.myOpenTaskWhere
      ? safe("blocked tasks", async () => {
          const waiting = await Task.findAll({ where: mergeWhere(ctx.myOpenTaskWhere!, { blockedById: { [Op.ne]: null } }), attributes: ["id", "blockedById"], limit: 100 });
          if (!waiting.length) return 0;
          const blockers = await Task.findAll({ where: { id: { [Op.in]: waiting.map((t) => t.blockedById!) }, status: { [Op.ne]: "Done" } }, attributes: ["id"] });
          const open = new Set(blockers.map((b) => b.id));
          return waiting.filter((t) => open.has(t.blockedById!)).length;
        })
      : undefined,
    work
      ? safe("sprints ending", () => Sprint.count({ where: { status: "active", endDate: { [Op.lte]: dateKeyIn(2, todayIst) } } }))
      : undefined,
    work ? safe("active projects", async () => Project.count({ where: mergeWhere({ status: "Active" }, await projectVisibilityWhere(req)) })) : undefined,
    work
      ? safe("done this week", () => Task.count({ where: { assigneeId: me, status: "Done", completedAt: { [Op.gte]: weekStart } } }))
      : undefined,
  ]);

  const requestItems: DeskItem[] = (requests ?? []).slice(0, 3).map((r) => ({
    id: r.id,
    title: r.title,
    subtitle: (r as unknown as { project?: { name: string } }).project?.name ?? null,
    at: r.projectId ?? null,
  }));
  const dealItems: DeskItem[] = (wonNoProject ?? []).slice(0, 3).map((d) => ({
    id: d.id,
    title: d.title,
    subtitle: Number(d.value) ? `₹${Math.round(Number(d.value)).toLocaleString("en-IN")}` : null,
  }));

  return {
    tab: "deliver",
    rows: rows([
      row("clientRequests", requests?.length, { items: requestItems }),
      row("wonNoProject", wonNoProject?.length, { items: dealItems }),
      row("teamOverdue", teamOverdue),
      row("overdue", mineOverdue),
      row("due", mineDue),
      row("blocked", blocked),
      row("sprintsEnding", sprintsEnding),
    ]),
    kpis: kpis([kpi("activeProjects", activeProjects), kpi("doneThisWeek", doneThisWeek), kpi("teamOverdue", teamOverdue), kpi("openRequests", requests?.length)]),
  };
}

/* ------------------------------- My day -------------------------------- */

async function myDayDesk(ctx: Ctx): Promise<Desk> {
  const { can, on } = ctx;
  const me = ctx.req.user!.userId;
  const [overdue, due, sign, myLeave, myAttendance, myClaims, selfReview, payslip, openTasks] = await Promise.all([
    myTasksDueFor(ctx, "overdue"),
    myTasksDueFor(ctx, "today"),
    documentsToSignFor(ctx),
    on("attendance") && can("leave:read") ? safe("my leave requests", () => LeaveRequest.count({ where: { userId: me, status: "Pending" } })) : undefined,
    on("attendance") && can("attendance:read") ? safe("my attendance requests", () => AttendanceRequest.count({ where: { userId: me, status: "Pending" } })) : undefined,
    on("payroll") && can("payslips:read") ? safe("my claims", () => ReimbursementClaim.count({ where: { userId: me, status: "pending" } })) : undefined,
    on("performance") && can("performance:read")
      ? safe("self review", () =>
          ReviewSubmission.count({
            where: { reviewerId: me, type: "self", status: "pending" },
            include: [{ model: ReviewCycle, as: "cycle", attributes: [], where: { status: "active" } }],
          })
        )
      : undefined,
    on("payroll") && can("payslips:read")
      ? safe("latest payslip", () =>
          Payslip.findOne({
            where: { userId: me },
            include: [{ model: Payroll, as: "payroll", attributes: ["month", "year", "status"], where: { status: { [Op.in]: ["processed", "paid"] } } }],
            order: [["createdAt", "DESC"]],
            attributes: ["id"],
          })
        )
      : undefined,
    ctx.myOpenTaskWhere ? safe("my open tasks", () => Task.count({ where: ctx.myOpenTaskWhere! })) : undefined,
  ]);
  const pendingMine = (myLeave ?? 0) + (myAttendance ?? 0) + (myClaims ?? 0);
  const pay = payslip as unknown as { id: string; payroll?: { month: number; year: number } } | null | undefined;

  return {
    tab: "me",
    rows: rows([
      row("overdue", overdue),
      row("due", due),
      row("sign", sign),
      row("selfReview", selfReview),
      row("myRequests", pendingMine, { meta: { leave: myLeave ?? 0, attendance: myAttendance ?? 0, claims: myClaims ?? 0 } }),
    ]),
    kpis: kpis([kpi("openTasks", openTasks)]),
    latestPayslip: pay?.payroll ? { id: pay.id, month: pay.payroll.month, year: pay.payroll.year } : null,
  };
}

/* ------------------------------- Summary ------------------------------- */

export async function homeSummary(req: AuthRequest, requestedTab?: unknown): Promise<HomeSummary> {
  const me = req.user!;
  const can = (...perms: string[]) => hasPermission(req, ...perms);
  const workspace = await workspaceContext(req);
  const disabled = workspace.disabled;
  const on = (key: string) => moduleOn(disabled, key);
  const todayIst = istDateKey();
  const startOfDay = new Date(`${todayIst}T00:00:00+05:30`);
  const endOfDay = new Date(startOfDay.getTime() + DAY);

  const available = availableTabs(req, disabled);
  const tab = resolveTab(req, available, requestedTab, await savedHomeTab(me.userId));

  // Tasks assigned to me that are not done, inside projects I can still see.
  const myOpenTaskWhere = on("work") && can("work:read")
    ? mergeWhere({ assigneeId: me.userId, status: { [Op.ne]: "Done" } }, await projectScopedWhere(req))
    : null;
  const ctx: Ctx = { req, can, on, todayIst, startOfDay, endOfDay, myOpenTaskWhere };
  const overview = tab === "overview";

  const [
    approvals, inboxUnread, chatsWaiting, ticketsAssigned, tasksDueToday, tasksOverdue, dueTasks, dealsPastClose, documentsToSign,
    meetings, leaveBalance, scheduleRow, openDeals, activeCampaigns, chatsToday, myOpenTasks, people, inToday, onLeaveToday, desk,
  ] = await Promise.all([
    overview ? approvalCounts(req, disabled) : undefined,
    overview ? inboxUnreadFor(ctx) : undefined,
    overview ? chatsWaitingFor(ctx) : undefined,
    overview ? ticketsAssignedFor(ctx) : undefined,
    overview ? myTasksDueFor(ctx, "today") : undefined,
    overview ? myTasksDueFor(ctx, "overdue") : undefined,
    myOpenTaskWhere
      ? safe("due task list", () =>
          Task.findAll({
            where: mergeWhere(myOpenTaskWhere, { dueDate: { [Op.lte]: todayIst } }),
            order: [["dueDate", "ASC"]],
            limit: 5,
            attributes: ["id", "title", "dueDate", "projectId", "status"],
          })
        )
      : undefined,
    overview ? dealsPastCloseFor(ctx) : undefined,
    overview ? documentsToSignFor(ctx) : undefined,
    on("meetings") && can("meetings:read")
      ? safe("meetings today", () =>
          Meeting.findAll({
            where: {
              status: "confirmed",
              startTime: { [Op.gte]: startOfDay, [Op.lt]: endOfDay },
              [Op.or]: [{ createdById: me.userId }, ...(me.companyEmail ? [{ attendees: { [Op.contains]: [me.companyEmail] } }] : [])],
            },
            order: [["startTime", "ASC"]],
            limit: 6,
            attributes: ["id", "summary", "startTime", "endTime", "meetLink"],
          })
        )
      : undefined,
    on("attendance") && can("leave:read")
      ? safe("leave balance", async () => {
          const balances = await LeaveBalance.findAll({ where: { userId: me.userId, year: Number(todayIst.slice(0, 4)) } });
          return balances.length ? balances.reduce((sum, b) => sum + Math.max(0, Number(b.allocated) - Number(b.used)), 0) : null;
        })
      : undefined,
    safe("work schedule", () => User.findByPk(me.userId, { attributes: ["workSchedule"] })),
    overview && on("crm") && can("crm:read") ? safe("open deals", () => Deal.count({ where: { status: "Open" } })) : undefined,
    overview && on("outreach") && can("outreach:read") ? safe("active campaigns", () => Campaign.count({ where: { stage: "Active" } })) : undefined,
    overview ? chatsTodayFor(ctx) : undefined,
    overview && myOpenTaskWhere ? safe("my open tasks", () => Task.count({ where: myOpenTaskWhere })) : undefined,
    overview || tab === "people" ? headcountFor(ctx) : undefined,
    overview || tab === "people" ? inTodayFor(ctx) : undefined,
    overview || tab === "people" ? onLeaveTodayFor(ctx) : undefined,
    tab === "people" ? peopleDesk(ctx, disabled)
      : tab === "sell" ? sellDesk(ctx)
      : tab === "deliver" ? deliverDesk(ctx)
      : tab === "me" ? myDayDesk(ctx)
      : Promise.resolve(null),
  ]);

  return {
    tabs: { available, current: tab },
    attention: overview
      ? {
          leaveApprovals: approvals?.leave,
          attendanceApprovals: approvals?.attendance,
          reimbursementApprovals: approvals?.reimbursements,
          inboxUnread,
          chatsWaiting,
          ticketsAssigned,
          tasksDueToday,
          tasksOverdue,
          dealsPastClose,
          documentsToSign,
        }
      : {},
    today: {
      tasks: (dueTasks ?? []).map((t) => ({
        id: t.id,
        title: t.title,
        dueDate: (t.dueDate as unknown as string) ?? null,
        projectId: t.projectId ?? null,
        status: t.status,
      })),
      meetings: (meetings ?? []).map((m) => ({ id: m.id, summary: m.summary, startTime: m.startTime, endTime: m.endTime, meetLink: m.meetLink })),
      leaveBalance: leaveBalance ?? null,
      workSchedule: scheduleRow?.workSchedule || null,
    },
    launcher: overview
      ? {
          crm: openDeals,
          outreach: activeCampaigns,
          inbox: inboxUnread,
          chatbot: chatsToday,
          work: myOpenTasks,
          meetings: meetings?.length,
          employees: people,
          attendance: inToday,
        }
      : {},
    pulse: inToday !== undefined && onLeaveToday !== undefined ? { inToday, onLeaveToday, people: people ?? 0 } : null,
    setup: await setupState(req, workspace),
    desk,
  };
}

/**
 * The first-run checklist, for the owner of a customer workspace only. The
 * platform workspace never needs it, and nobody else can act on most steps.
 */
async function setupState(req: AuthRequest, workspace: WorkspaceContext): Promise<HomeSummary["setup"]> {
  if (req.user!.roleSlug !== "superadmin" || workspace.isPlatform) return null;
  const org = await safe("organization", () => Organization.findByPk(req.user!.organizationId));
  if (!org) return null;

  const chatbotAllowed = planState(org).limits.chatbots !== 0;
  const [people, leads, campaigns, projects, chatbots, leaveTypes, rules, salaried, portalGuests] = await Promise.all([
    safe("setup people", () => User.count({ where: { status: "active", userType: "internal" } })),
    safe("setup leads", () => Lead.count()),
    safe("setup campaigns", () => Campaign.count({ where: { stage: { [Op.ne]: "Draft" } } })),
    safe("setup projects", () => Project.count()),
    chatbotAllowed ? safe("setup chatbot", () => Chatbot.count({ where: { installedAt: { [Op.ne]: null } } })) : undefined,
    safe("setup leave types", () => LeaveType.count()),
    safe("setup attendance rules", () => AttendancePolicy.count()),
    safe("setup salaries", () => User.count({ where: { status: "active", userType: "internal", basicSalary: { [Op.gt]: 0 } } })),
    safe("setup portal", () => User.count({ where: { userType: "guest" } })),
  ]);

  const onboarding = org.settings?.onboarding ?? {};
  return {
    goal: onboarding.goal ?? null,
    profiles: onboarding.profiles ?? null,
    teamSize: onboarding.teamSize ?? null,
    completedAt: onboarding.completedAt ?? null,
    skippedAt: onboarding.skippedAt ?? null,
    dismissed: !!onboarding.dismissedAt,
    chatbotAllowed,
    steps: {
      verifyEmail: !org.settings?.pendingEmailVerification,
      inviteTeam: (people ?? 0) >= 2,
      importContacts: (leads ?? 0) > 0,
      firstCampaign: (campaigns ?? 0) > 0,
      firstProject: (projects ?? 0) > 0,
      installChatbot: (chatbots ?? 0) > 0,
      leaveTypes: (leaveTypes ?? 0) > 0,
      importPeople: (people ?? 0) >= 3,
      workRules: (rules ?? 0) > 0,
      salarySetup: (salaried ?? 0) > 0,
      sharePortal: (portalGuests ?? 0) > 0,
    },
  };
}
