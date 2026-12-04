"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { TbArrowLeft, TbArrowRight, TbBriefcase, TbCheck, TbChevronDown, TbPlus, TbTargetArrow, TbTrash, TbUsers } from "react-icons/tb";
import adminImages from "@/constants/admin/images";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";
import { usePermissions } from "@/context/PermissionsContext";
import { MODULES } from "@/components/Admin/Common/navConfig";
import { PROFILES, ROLE_HOME, SWITCHABLE_MODULES, TEAM_SIZES, type Profile } from "@/lib/profiles";
import type { HomeSummary } from "@/components/Admin/Home/types";

const ICONS: Record<Profile, React.ReactNode> = {
  sell: <TbTargetArrow size={20} />,
  deliver: <TbBriefcase size={20} />,
  people: <TbUsers size={20} />,
};
const LEGACY_GOAL: Record<string, Profile> = { sell: "sell", deliver: "deliver", team: "people" };
const FREE_SEATS = 5;

interface RoleOption { id: string; name: string; slug: string }
interface InviteRow { name: string; email: string; roleId: string; status?: "sent" | "error"; message?: string }

/**
 * The setup page right after signup: "What will you run on Rhinon?"
 *
 * Three cards — Sell, Deliver, People — switch whole groups of modules on;
 * "Customise modules" fine-tunes them one by one. The answer writes the same
 * module switches as Settings, so the sidebar, Home and search show only what
 * the team uses. Step two invites the team, each with a role that decides the
 * Home they land on. Skipping keeps everything on, as before.
 */
export function WorkspaceSetup() {
  const router = useRouter();
  const role = usePathname().split("/")[1] || "superadmin";
  const { isOwner, ready, roleSlug, account, refresh } = usePermissions();
  const home = `/${role}/dashboard`;

  const [step, setStep] = useState<1 | 2>(1);
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(SWITCHABLE_MODULES.map((m) => [m, false])));
  const [touched, setTouched] = useState(false);
  const [customise, setCustomise] = useState(false);
  const [teamSize, setTeamSize] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [roles, setRoles] = useState<RoleOption[]>([]);
  const [invites, setInvites] = useState<InviteRow[]>([{ name: "", email: "", roleId: "" }]);
  const [sending, setSending] = useState(false);

  // Only the owner of a customer workspace sets it up. Wait for a known role: if
  // /auth/me failed, bouncing a real owner off setup would be worse than staying.
  useEffect(() => {
    if (ready && roleSlug && (!isOwner || account.organization?.isPlatform)) router.replace(home);
  }, [ready, roleSlug, isOwner, account.organization?.isPlatform, router, home]);

  // Start from what the workspace already said: an earlier setup, the old single goal, or its switches.
  useEffect(() => {
    apiFetch<HomeSummary>("/home/summary?tab=overview")
      .then((s) => {
        if (touched) return;
        const setup = s.setup;
        const chosen = setup?.profiles?.length ? setup.profiles : setup?.goal ? [LEGACY_GOAL[setup.goal]] : [];
        if (setup?.teamSize) setTeamSize(setup.teamSize);
        if (!chosen.length) return;
        const disabled = account.organization?.disabledModules ?? [];
        setOn(Object.fromEntries(SWITCHABLE_MODULES.map((m) => {
          const profile = PROFILES.find((p) => p.modules.includes(m))!.key;
          return [m, chosen.includes(profile) && !disabled.includes(m)];
        })));
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    apiFetch<RoleOption[]>("/roles")
      .then((list) => setRoles(list.filter((r) => r.slug !== "superadmin" && r.slug !== "collaborator")))
      .catch(() => {});
  }, []);

  const profileState = (key: Profile) => {
    const modules = PROFILES.find((p) => p.key === key)!.modules;
    const count = modules.filter((m) => on[m]).length;
    return { selected: count > 0, partial: count > 0 && count < modules.length };
  };
  const chosenProfiles = PROFILES.filter((p) => profileState(p.key).selected).map((p) => p.key);
  const defaultRoleId = useMemo(() => roles.find((r) => r.slug === "employee")?.id ?? roles[0]?.id ?? "", [roles]);

  const toggleProfile = (key: Profile) => {
    setTouched(true);
    const modules = PROFILES.find((p) => p.key === key)!.modules;
    const next = !profileState(key).selected;
    setOn((o) => ({ ...o, ...Object.fromEntries(modules.map((m) => [m, next])) }));
  };

  const skip = async () => {
    setSaving(true);
    try {
      await apiFetch("/home/setup", { method: "PUT", body: JSON.stringify({ skip: true }) });
    } catch {
      /* skipping must never trap anyone here */
    }
    router.replace(home);
  };

  const saveProfiles = async () => {
    if (!chosenProfiles.length) return;
    setSaving(true);
    try {
      await apiFetch("/home/setup", {
        method: "PUT",
        body: JSON.stringify({ profiles: chosenProfiles, disabled: SWITCHABLE_MODULES.filter((m) => !on[m]), teamSize }),
      });
      refresh();
      if (teamSize === "solo") router.replace(home);
      else setStep(2);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save that. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const sendInvites = async () => {
    const rows = invites.map((r, i) => ({ ...r, i })).filter((r) => r.status !== "sent" && (r.name.trim() || r.email.trim()));
    if (!rows.length) { router.replace(home); return; }
    setSending(true);
    let failed = 0;
    // One at a time: the seat limit is checked per person, and a failure should only mark its own row.
    for (const r of rows) {
      try {
        await apiFetch("/employees", { method: "POST", body: JSON.stringify({ fullName: r.name.trim(), personalEmail: r.email.trim(), roleId: r.roleId || defaultRoleId }) });
        setInvites((list) => list.map((x, j) => (j === r.i ? { ...x, status: "sent", message: undefined } : x)));
      } catch (err) {
        failed += 1;
        setInvites((list) => list.map((x, j) => (j === r.i ? { ...x, status: "error", message: err instanceof Error ? err.message : "Could not send" } : x)));
      }
    }
    setSending(false);
    if (failed === 0) {
      toast.success(rows.length === 1 ? "Invite sent." : `${rows.length} invites sent.`);
      router.replace(home);
    }
  };

  const updateInvite = (i: number, patch: Partial<InviteRow>) => setInvites((list) => list.map((x, j) => (j === i ? { ...x, ...patch, status: undefined, message: undefined } : x)));

  return (
    <div className="min-h-svh bg-background">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-12">
        <header className="flex items-center justify-between gap-4">
          <Image src={adminImages.Logo_Rhinon_Tech_Dark} alt="Rhinon Tech" priority className="h-9 w-auto object-contain" />
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>{`Step ${step} of 2`}</span>
            <button onClick={step === 1 ? skip : () => router.replace(home)} disabled={saving} className="rounded-md px-2 py-1 hover:bg-muted hover:text-foreground" data-testid="setup-skip">
              {step === 1 ? "Skip, show me everything" : "Skip for now"}
            </button>
          </div>
        </header>

        {step === 1 ? (
          <section className="flex flex-col gap-6" data-testid="setup-step-1">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">What will you run on Rhinon?</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">Pick one or more. We will show only these in your menu and give each person a Home for their job. You can change this any time in Settings.</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {PROFILES.map((p) => {
                const state = profileState(p.key);
                return (
                  <button
                    key={p.key}
                    type="button"
                    role="checkbox"
                    aria-checked={state.partial ? "mixed" : state.selected}
                    onClick={() => toggleProfile(p.key)}
                    className={cn(
                      "group relative flex flex-col gap-3 rounded-xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      state.selected ? "border-primary bg-primary/[0.06]" : "border-border bg-card/60 hover:border-foreground/20 hover:bg-card"
                    )}
                    data-testid={`setup-card-${p.key}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className={cn("flex h-10 w-10 items-center justify-center rounded-lg", state.selected ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary")}>{ICONS[p.key]}</span>
                      <span className={cn("flex h-5 w-5 items-center justify-center rounded-full border", state.selected ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
                        {state.selected && <TbCheck size={12} strokeWidth={3} />}
                      </span>
                    </div>
                    <div>
                      <p className="text-2xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">{p.eyebrow}</p>
                      <p className="mt-0.5 text-base font-semibold text-foreground">{p.title}</p>
                      <p className="mt-1 text-sm leading-5 text-muted-foreground">{p.body}</p>
                      {state.partial && <p className="mt-2 text-xs font-medium text-primary">Some modules switched off</p>}
                    </div>
                  </button>
                );
              })}
            </div>

            <div>
              <button onClick={() => setCustomise((c) => !c)} aria-expanded={customise} className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-foreground">
                Customise modules <TbChevronDown size={15} className={cn("transition-transform", customise && "rotate-180")} />
              </button>
              {customise && (
                <div className="mt-3 grid gap-4 rounded-xl border border-border bg-card/50 p-4 sm:grid-cols-3" data-testid="setup-customise">
                  {PROFILES.map((p) => (
                    <div key={p.key}>
                      <p className="mb-2 text-2xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">{p.eyebrow}</p>
                      <ul className="space-y-2">
                        {p.modules.map((m) => (
                          <li key={m} className="flex items-center justify-between gap-3 text-sm">
                            <label htmlFor={`mod-${m}`} className="text-foreground/90">{MODULES[m]?.label ?? m}</label>
                            <Switch id={`mod-${m}`} checked={!!on[m]} onCheckedChange={(v) => { setTouched(true); setOn((o) => ({ ...o, [m]: v })); }} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="text-sm font-medium text-foreground">How many people will use Rhinon?</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Team size">
                {TEAM_SIZES.map((t) => (
                  <button
                    key={t.key}
                    role="radio"
                    aria-checked={teamSize === t.key}
                    onClick={() => setTeamSize(t.key)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                      teamSize === t.key ? "border-primary bg-primary/10 font-medium text-primary" : "border-border text-foreground/80 hover:bg-muted"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              {teamSize && teamSize !== "solo" && teamSize !== "2-5" && (
                <p className="mt-2 text-xs text-muted-foreground">{`The Free plan covers up to ${FREE_SEATS} people. You can invite the first ${FREE_SEATS} now and upgrade in Settings › Plan & usage when you need more.`}</p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-border pt-5">
              {!chosenProfiles.length && <span className="text-xs text-muted-foreground">Pick at least one to continue.</span>}
              <Button onClick={saveProfiles} disabled={saving || !chosenProfiles.length} data-testid="setup-continue">
                {saving ? "Saving…" : teamSize === "solo" ? "Open my workspace" : "Continue"} <TbArrowRight size={15} />
              </Button>
            </div>
          </section>
        ) : (
          <section className="flex flex-col gap-6" data-testid="setup-step-2">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Invite your team</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">Each person gets an email to set their password. Their role decides what they can see and the Home they land on.</p>
            </div>

            <div className="space-y-3">
              {invites.map((row, i) => {
                const roleSlug = roles.find((r) => r.id === (row.roleId || defaultRoleId))?.slug ?? "";
                return (
                  <div key={i} className="rounded-xl border border-border bg-card/50 p-3">
                    <div className="grid gap-2 sm:grid-cols-[1fr_1.3fr_1fr_auto]">
                      <Input aria-label="Name" placeholder="Name" value={row.name} onChange={(e) => updateInvite(i, { name: e.target.value })} disabled={row.status === "sent"} />
                      <Input aria-label="Email" type="email" placeholder="name@gmail.com" value={row.email} onChange={(e) => updateInvite(i, { email: e.target.value })} disabled={row.status === "sent"} />
                      <NativeSelect aria-label="Role" value={row.roleId || defaultRoleId} onChange={(e) => updateInvite(i, { roleId: e.target.value })} disabled={row.status === "sent"} className="w-full">
                        {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                      </NativeSelect>
                      <button
                        onClick={() => setInvites((list) => (list.length === 1 ? [{ name: "", email: "", roleId: "" }] : list.filter((_, j) => j !== i)))}
                        disabled={row.status === "sent"}
                        className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="Remove this person"
                      >
                        <TbTrash size={16} />
                      </button>
                    </div>
                    <p className={cn("mt-2 text-xs", row.status === "error" ? "text-red-600 dark:text-red-300" : row.status === "sent" ? "text-emerald-600 dark:text-emerald-300" : "text-muted-foreground")}>
                      {row.status === "error" ? row.message : row.status === "sent" ? "Invite sent." : ROLE_HOME[roleSlug] ? `Lands on ${ROLE_HOME[roleSlug]}.` : ""}
                    </p>
                  </div>
                );
              })}
              <button onClick={() => setInvites((list) => [...list, { name: "", email: "", roleId: "" }])} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                <TbPlus size={15} /> Add another
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
              <Button variant="ghost" onClick={() => setStep(1)} disabled={sending}>
                <TbArrowLeft size={15} /> Back
              </Button>
              <Button onClick={sendInvites} disabled={sending} data-testid="setup-finish">
                {sending ? "Sending…" : invites.some((r) => r.status !== "sent" && (r.name.trim() || r.email.trim())) ? "Send invites and open my workspace" : "Open my workspace"} <TbArrowRight size={15} />
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
