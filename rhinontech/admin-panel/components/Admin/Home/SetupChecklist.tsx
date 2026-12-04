"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { TbAdjustmentsHorizontal, TbArrowRight, TbCheck, TbX } from "react-icons/tb";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Goal, Profile, SetupState, SetupStep } from "./types";

const STEP_COPY: Record<SetupStep, { title: string; body: string }> = {
  verifyEmail: { title: "Confirm your email", body: "Sending switches on once you click the link we emailed you. You can resend it from the banner at the top." },
  inviteTeam: { title: "Invite your team", body: "Add the people you work with and choose what each of them can see." },
  importContacts: { title: "Add your contacts", body: "Import a CSV of leads, or add your first one by hand." },
  firstCampaign: { title: "Send your first campaign", body: "AI drafts each email from your leads. Nothing goes out until you approve it." },
  firstProject: { title: "Create your first project", body: "Plan the work in tasks, then share a portal with your client." },
  installChatbot: { title: "Put the AI chatbot on your website", body: "Train it on your site and paste one line of code." },
  leaveTypes: { title: "Set up leave types", body: "Casual, sick, earned: how many days of each, so your team can request time off." },
  importPeople: { title: "Add your team", body: "Import a spreadsheet of employees, or add them one by one with their joining dates." },
  workRules: { title: "Set shifts and attendance rules", body: "Working hours, grace time and weekly offs, so clock-ins and late marks are right." },
  salarySetup: { title: "Set up salaries", body: "Salary structures for your people, so you can run payroll and send payslips." },
  sharePortal: { title: "Share a project with a client", body: "Invite a client to the portal, so they follow progress and send requests there." },
};

/** The older single answer, before the setup page picked profiles. */
const ORDER: Record<Goal | "none", SetupStep[]> = {
  sell: ["verifyEmail", "inviteTeam", "importContacts", "firstCampaign", "installChatbot"],
  deliver: ["verifyEmail", "inviteTeam", "firstProject", "importContacts", "installChatbot"],
  team: ["verifyEmail", "inviteTeam", "leaveTypes", "firstProject"],
  none: ["verifyEmail", "inviteTeam", "importContacts", "firstProject", "installChatbot"],
};

/** The steps each profile adds, in the order a new workspace usually does them. */
const PROFILE_STEPS: Record<Profile, SetupStep[]> = {
  sell: ["importContacts", "firstCampaign", "installChatbot"],
  deliver: ["firstProject", "sharePortal"],
  people: ["importPeople", "leaveTypes", "workRules", "salarySetup"],
};

export function stepsFor(setup: SetupState): SetupStep[] {
  const base: SetupStep[] = setup.profiles?.length
    ? ["verifyEmail", "inviteTeam", ...setup.profiles.flatMap((p) => PROFILE_STEPS[p])]
    : ORDER[setup.goal ?? "none"];
  // The chatbot is a paid add-on: no step for something the plan can't do.
  return [...new Set(base)].filter((step) => step !== "installChatbot" || setup.chatbotAllowed);
}

export function setupComplete(setup: SetupState): boolean {
  return stepsFor(setup).every((step) => setup.steps[step]);
}

/**
 * Shown to the owner until they pick what the workspace runs on (the setup
 * page after signup). Everything stays on until they do.
 */
export function TailorCard({ setupHref, onHide }: { setupHref: string; onHide: () => void }) {
  return (
    <section className="flex flex-wrap items-center gap-4 rounded-xl glass-card p-5" data-testid="tailor-card">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <TbAdjustmentsHorizontal size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="text-base font-semibold text-foreground">Tailor Rhinon to your team</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">Pick what you run here (Sell, Deliver or People) and we will hide the rest and give each person a Home for their job.</p>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onHide} className="rounded-md px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground">Not now</button>
        <Link href={setupHref} prefetch={false} className="inline-flex items-center gap-1 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90">
          Choose <TbArrowRight size={13} />
        </Link>
      </div>
    </section>
  );
}

/** The first-run checklist: done steps ticked, the next one opened up with a way to do it. */
export function SetupChecklist({ setup, hrefFor, onDismiss }: { setup: SetupState; hrefFor: (step: SetupStep) => string | null; onDismiss: () => void }) {
  const steps = stepsFor(setup);
  const doneCount = steps.filter((step) => setup.steps[step]).length;
  const next = steps.find((step) => !setup.steps[step]);
  const [hiding, setHiding] = useState(false);

  const dismiss = async () => {
    setHiding(true);
    try {
      await apiFetch("/home/onboarding", { method: "PUT", body: JSON.stringify({ dismissed: true }) });
      onDismiss();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not hide the checklist");
      setHiding(false);
    }
  };

  return (
    <section id="setup" className="scroll-mt-4 overflow-hidden rounded-xl glass-card" data-testid="setup-checklist">
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-foreground">Get set up</h2>
          <p className="text-xs text-muted-foreground">{`${doneCount} of ${steps.length} done`}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden h-1.5 w-32 overflow-hidden rounded-full bg-muted sm:block" aria-hidden>
            <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(doneCount / steps.length) * 100}%` }} />
          </div>
          <button onClick={dismiss} disabled={hiding} className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Hide the checklist" title="Hide the checklist">
            <TbX size={16} />
          </button>
        </div>
      </div>
      <ol className="divide-y divide-border">
        {steps.map((step) => {
          const done = setup.steps[step];
          const isNext = step === next;
          const href = hrefFor(step);
          return (
            <li key={step} className={cn("flex items-start gap-3 px-5 py-3", isNext && "bg-primary/[0.04]")}>
              <span
                className={cn(
                  "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                  done ? "border-emerald-500 bg-emerald-500 text-white" : isNext ? "border-primary" : "border-border"
                )}
              >
                {done && <TbCheck size={12} strokeWidth={3} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className={cn("text-sm font-medium", done ? "text-muted-foreground line-through" : "text-foreground")}>{STEP_COPY[step].title}</p>
                {isNext && <p className="mt-0.5 text-xs text-muted-foreground">{STEP_COPY[step].body}</p>}
              </div>
              {!done && href && (
                <Link
                  href={href}
                  prefetch={false}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold",
                    isNext ? "bg-primary text-primary-foreground hover:bg-primary/90" : "text-foreground/80 hover:bg-muted"
                  )}
                >
                  {isNext ? "Start" : "Open"} <TbArrowRight size={13} />
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
