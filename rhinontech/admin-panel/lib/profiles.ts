/**
 * Profiles: Sell, Deliver and People — the three jobs a workspace runs on
 * Rhinon. Mirrors backend/src/config/profiles.ts; the module keys are the
 * sidebar's NAV_SECTIONS keys.
 */
export type Profile = "sell" | "deliver" | "people";

export const PROFILES: Array<{ key: Profile; eyebrow: string; title: string; body: string; modules: string[] }> = [
  { key: "sell", eyebrow: "Sell", title: "Win clients", body: "CRM, Outreach, Inbox and the AI Agent for your website", modules: ["crm", "outreach", "inbox", "chatbot", "analytics"] },
  { key: "deliver", eyebrow: "Deliver", title: "Deliver projects", body: "Projects, a client portal, Chat, Meetings and Docs", modules: ["work", "chat", "meetings", "pages"] },
  { key: "people", eyebrow: "People", title: "Run my team", body: "Employees, Hiring, Attendance & Leave, Payroll and Performance", modules: ["employees", "attendance", "payroll", "performance"] },
];

export const SWITCHABLE_MODULES = PROFILES.flatMap((p) => p.modules);

export const TEAM_SIZES: Array<{ key: string; label: string }> = [
  { key: "solo", label: "Just me" },
  { key: "2-5", label: "2–5" },
  { key: "6-20", label: "6–20" },
  { key: "21-50", label: "21–50" },
  { key: "50+", label: "50+" },
];

/** Where each seeded role lands on Home, so whoever invites them knows what the person will see first. */
export const ROLE_HOME: Record<string, string> = {
  admin: "Overview, with everything waiting across the workspace",
  hr: "People: approvals, interviews, joiners and payroll",
  "sales-rep": "Sell: visitors, replies, follow-ups and deals",
  "sales-manager": "Sell: visitors, replies, follow-ups and deals",
  "project-manager": "Deliver: client requests, overdue and blocked tasks",
  employee: "My day: clock-in, tasks, leave and payslips",
};
