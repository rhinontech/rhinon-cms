# Profiles and a Home that shows your day

| | |
|---|---|
| Date | 5 December 2026 |
| Branch | `feat/profile-homes`, cut from `beta` at `04d759c` |
| Database used for checks | `rhinontech-beta`, through the :6543 tunnel |
| Builds on | [ADMIN_PANEL_LAUNCH_REVIEW.md](ADMIN_PANEL_LAUNCH_REVIEW.md) Priority 1 (U1–U6) and [UI_UX_DESIGN_AUDIT.md](UI_UX_DESIGN_AUDIT.md) |
| Decisions taken with the founder | Profiles are named **Sell · Deliver · People**. Signup asks with **3 big cards**. Build all phases |

Terms used:
- **Profile:** one of Sell, Deliver or People, a group of modules a workspace switches on together.
- **Home tab:** the page a person lands on, built for their job.
- **Owner:** the workspace's superadmin.

---

## 1. Why

Two pieces of feedback, ten days apart:

> "The product is nice, but the user experience is very bad. People should land on the dashboard and know exactly what to do." (25 November 2026)

> "We are not having the right UX designs. Make it a customisable product: when somebody signs up, ask what they need Rhinon for (HR portal, project management…) and give them the dashboard accordingly. When HR lands on the dashboard, she should see her daily work directly, in one click." (5 December 2026)

The November work (U1–U6) fixed the *map*: a grouped sidebar, one Home, ⌘K and one Approvals page. It didn't fix *relevance*. Every workspace still gets every module, and every person gets the same Home.

| What the code did before this branch | Evidence |
|---|---|
| Signup asks six fields and nothing about intent, then lands everyone on `/superadmin/dashboard` | `components/Auth/Signup/Signup.tsx:127` |
| The only question is a single-choice "What do you want to do first?" card on Home. It's owner-only, only reorders 4 quick actions and the checklist, and "Not now" isn't saved | `components/Admin/Home/SetupChecklist.tsx:38-87`, `routes/home.ts:44-78` |
| One Home layout for HR, sales, project managers and employees. Rows are filtered by permission only. HR sees inbox counts, but not hiring, joiners, exits or payroll | `services/homeSummary.ts`, `components/Admin/Home/HomePage.tsx` |
| Switching a module off hides only menu items. Home rows, quick actions, ⌘K record results and direct URLs ignore it, and so does mobile | `routes/workspace.ts:56-75`, `services/search.ts` |
| Names still clash: "Accounts" (CRM and Settings), "Team" (Team Chat, Teams, Team calendar, Performance › Team), "Sequences" vs "Workflows", "Changes & bugs" for client requests, "HR & People" inside People | `components/Admin/Common/navConfig.ts` `MODULES`, `PAGE_LABELS` |

## 2. Decisions

1. **Two layers of personalisation.**
   - *Workspace:* the owner chooses at signup which profiles are on. This writes the existing `settings.disabledModules`.
   - *Person:* which Home tab you land on. It comes from your role and permissions, and you can switch; the choice is remembered on your account.
2. **One name per thing still holds.** "Profile-specific nomenclature" means each profile's labels use its users' everyday words, chosen once. It does not mean different names for the same object in different places.
3. **Switched off doesn't mean deleted.**
   - The data stays, and the owner can switch a profile back on at any time.
   - It isn't a permission (roles still decide access, as G2.10 intended). But "off" now holds everywhere: Home, ⌘K, the sidebar, and a clear page at the old URL.
4. **Ask only what we use.**
   - Team size decides whether to show the invite step, and states the Free 5-person cap honestly.
   - There's no industry or role question until templates exist to act on it.
5. **No promise the product can't keep.** People is "salary runs, payslips and reimbursements", never "compliant payroll" (launch review G3.1 and the website claims register).
6. **Existing workspaces change nothing until the owner opts in.** The platform workspace (`isPlatform`) skips setup.
7. **Support stays inside Sell.** AI Agent chats, tickets and the help center are part of Sell. A support-only person sees only the chat and ticket rows, because rows are permission-filtered. A 4th profile waits for support-only customers.

## 3. The profiles

| | **Sell**: Win clients | **Deliver**: Deliver projects | **People**: Run my team |
|---|---|---|---|
| Modules | CRM, Outreach (+ Sequences), Inbox, AI Agent, Website visitors | Projects, Chat, Meetings, Docs | Employees (+ Hiring, Documents), Attendance & Leave, Payroll, Performance |
| Module keys | `crm, outreach, inbox, chatbot, analytics` | `work, chat, meetings, pages` | `employees, attendance, payroll, performance` |
| Who lands here | Founder-sellers, Sales rep and Sales manager roles, support agents | Project manager role, team leads | HR role, anyone who approves leave, attendance or claims |

Everyone also has **My day**: their own clock-in, tasks, requests, documents, leave and payslips. Owners and admins also have **Overview**: everything waiting on them across the profiles that are on.

### 3.1 What each tab shows

Every row exists only if the person may see it, the module is on, and the count isn't zero. Rows are ordered by urgency: someone waiting on you, then a decision blocking someone, then overdue, then due today, then upkeep.

**People**

| Row | Source | Action |
|---|---|---|
| Leave requests to approve | `LeaveRequest.status = 'Pending'` | Approve / Reject inline |
| Attendance corrections to approve | `AttendanceRequest.status = 'Pending'` | Approve / Reject inline |
| Reimbursement claims to review | `ReimbursementClaim.status = 'pending'` | Approve / Reject inline |
| Interviews today | `Interview.status = 'scheduled'`, `scheduledAt` today | Open hiring |
| Interviews waiting for feedback | `Interview.status = 'scheduled'`, `scheduledAt` in the past, `feedbackAt` null | Open hiring |
| New applicants to screen | `Candidate.stage = 'applied'` | Open hiring |
| Offer letters and NDAs not signed yet | `Document.category ∈ (offer_letter, nda)`, `signingToken` set, `signedAt` null | Open documents |
| Document requests still open | `Document.isRequest = true` | Open requests |
| Joining in the next 7 days | `User.joiningDate`, active internal users | Open employees |
| Leaving in the next 30 days | `User.exitDate` | Open employees |
| Payroll not processed or paid | `Payroll` for the month (current month from the 20th, otherwise last month), `status ≠ 'paid'` | Run payroll |
| Manager reviews to write | `ReviewSubmission` type manager, `reviewerId` = me, pending | Open reviews |

At a glance: In today · On leave · Headcount · Open roles (`JobOpening.status = 'open'`).

**Sell**

| Row | Source | Action |
|---|---|---|
| Website visitors waiting for a person | `ChatConversation` open, mode human, unread | Answer |
| Tickets assigned to you | `ChatbotTicket` open or pending, assigned to me | Open |
| Unread emails in your Inbox | `InboxEmail` unread in my mailboxes | Open |
| AI drafts waiting for approval | `Lead.aiDraft` set, `draftApproved = false`, not yet emailed | Review drafts |
| Follow-ups due | `Task` linked to a lead or deal, assigned to me, due today or earlier, not done | See tasks |
| Deals past their close date | `Deal` Open, mine, `expectedCloseDate` before today | Update |
| Deals with no change for 14 days | `Deal` Open, mine, `updatedAt` more than 14 days ago | Update |
| New leads assigned to you this week | `Lead.ownerId` = me, `lifecycleStage = 'New'`, `addedAt` in the last 7 days | Open leads |

At a glance: Open pipeline (₹, deals I can see) · Won this month · New leads this week · Chats today.

**Deliver**

| Row | Source | Action |
|---|---|---|
| Client requests waiting | `ClientRequest.status = 'Open'`, no `convertedTaskId`, in projects I can see | Open |
| Won deals with no project yet | `Deal.status = 'Won'` (last 90 days) with no `Project.dealId` pointing at it | Start project |
| Overdue tasks in projects you own | `Task` not done, past due, `Project.ownerId` = me | See tasks |
| Your overdue tasks / due today | `Task` assigned to me | See tasks |
| Blocked tasks | my open `Task` with `blockedById` set | See tasks |
| Sprints ending in 2 days | `Sprint.status = 'active'`, `endDate` within 2 days | Open sprint |

At a glance: Active projects · Done this week (mine) · Overdue (projects I own) · Open client requests.

**My day**

The rows:
- Overdue tasks;
- tasks due today;
- documents to sign;
- my requests still pending (leave, attendance, claims);
- a self-review to write.

The Today panel also shows clock in/out and breaks, meetings, leave balance with "Request leave", and the latest payslip.

**Overview**

Overview keeps today's cross-module "Needs your attention" list, limited to profiles that are on, plus the setup checklist, team pulse and workspace launcher.

### 3.2 Which tab opens first

1. The person's saved choice, if they can still see it.
2. By role: `hr` → People, `sales-rep`/`sales-manager` → Sell, `project-manager` → Deliver, `superadmin`/`admin` → Overview.
3. Otherwise, the only profile tab they qualify for.
4. Otherwise, My day.

Who qualifies for each tab (backend, `services/homeTabs.ts`):

| Tab | Rule |
|---|---|
| Sell | `crm:write`, `outreach:write` or `chatbot:read`, and a Sell module is on |
| Deliver | `work:write`, and Projects is on |
| People | `employees:write`, `leave:write`, `attendance:write` or `payroll:write`, and a People module is on |
| Overview | owner or admin |
| My day | everyone |

### 3.3 Wireframe: the HR person's Home

```text
Good morning, Priya                                [Overview  My day  Sell  Deliver  People●]
Friday 5 December · here is what needs you        [+ Add employee] [Run payroll] [Hiring]
┌ Needs you ───────────────────────────────────────────────────────────────────────────┐
│ 3  leave requests to approve      Asha · Casual · 2 days      [Approve] [Reject]  All → │
│ 2  attendance corrections         Ravi · missed clock-out     [Approve] [Reject]      │
│ 1  interview today                Rahul K. · Frontend dev · 3:00 pm          Open →   │
│ 1  offer letter not signed yet                                               Open →   │
│ 2  people joining this week                                                  Open →   │
│ ●  November payroll is still a draft                                          Run →   │
└───────────────────────────────────────────────────────────────────────────────────────┘
┌ At a glance ─────────────────────┐  ┌ Shortcuts ──────────────────────────────────────┐
│ 12 in today · 2 on leave          │  │ Employees · Hiring · Attendance · Leave calendar │
│ 15 people · 2 open roles          │  │ Payroll · Documents                              │
└───────────────────────────────────┘  └─────────────────────────────────────────────────┘
```

The Sell, Deliver and My day tabs share the same three blocks (Needs you, At a glance, Shortcuts). Only the rows and links change, so a person who switches tabs never learns a new layout.

## 4. Signup: 3 big cards

```text
Step 1 of 2                                                     Skip, show me everything
What will you run on Rhinon?        Pick one or more. You can change this any time.
┌ SELL ──────────────┐ ┌ DELIVER ────────────┐ ┌ PEOPLE ─────────────┐
│ Win clients      ✓ │ │ Deliver projects  ✓ │ │ Run my team         │
│ CRM, Outreach,     │ │ Projects, Chat,     │ │ Employees, Hiring,  │
│ Inbox, AI Agent    │ │ Meetings, Docs      │ │ Leave, Payroll      │
└────────────────────┘ └─────────────────────┘ └─────────────────────┘
Customise modules ▾                       How many people will use Rhinon?
                                          (Just me) (2–5) (6–20) (21–50) (50+)
                                                                     [ Continue → ]

Step 2 of 2
Invite your team                                                   Skip for now
Name            Email                 Role
[ Asha Rao  ] [ asha@gmail.com    ] [ Sales rep      ▾ ]
[ + Add another ]
Free covers up to 5 people. Each person lands on a Home built for their role.
                                                          [ Open my workspace → ]
```

Rules:
- **Signup goes to `/{role}/setup`.** Leaving the setup page (or "Skip") keeps every module on, as before. Home then shows a "Tailor Rhinon to your team" card to the owner until they finish or dismiss it.
- **At least one card must be on to continue.** "Customise modules" shows one switch per module under its card, so "HR portal without payroll" is two clicks.
- **"Just me" skips step 2.**
- **Invites use the existing invite flow** (`POST /employees` with `fullName`, `personalEmail`, `roleId`; G1.1 role templates). A failed invite shows inline without losing the others.
- **Existing workspaces:** the owner sees the same "Tailor" card, which opens the same page. The old `goal` answer pre-selects its card.
- **Settings:** Settings › General › Modules shows the same three groups with an "all on / all off" switch per profile.

Stored in `organizations.settings.onboarding`:

```ts
{ profiles: ("sell" | "deliver" | "people")[]; teamSize: "solo" | "2-5" | "6-20" | "21-50" | "50+"; completedAt?: string; skippedAt?: string; goal?: legacy }
```

`settings.disabledModules` = every switchable module that isn't chosen.

## 5. Navigation and names

| Area | Before | After | Why |
|---|---|---|---|
| Home | one list | **Home** with tabs: Overview · My day · Sell · Deliver · People | one landing page, organised by job |
| CRM | Accounts | **Companies** | plain; "Accounts" also meant Settings › connected accounts |
| Outreach | LinkedIn | **LinkedIn posts** | says what it is |
| Sequences | Workflows / Enrollments | **Sequences / Enrolled leads** | the module is called Sequences |
| AI Agent | Training | **Knowledge** | what the agent learns from |
| Sell | Analytics | **Website visitors** | what the module actually shows |
| Deliver | Team Chat | **Chat** | ends the four-way "Team" overload; the website product is "Chat & Meetings" |
| Projects | Changes & bugs | **Client requests** | the website's term; matches `ClientRequest` |
| People | HR & People (Hiring inside) | **Employees**, plus **Hiring** as its own sidebar item | "People › HR & People" repeated itself; hiring is daily HR work, now one click |
| Attendance | Attendance approvals / Attendance rules | **Attendance corrections** ("regularisation" stays a search word) / **Shifts & rules** | plain words, and the Indian term stays findable |
| Leave | Team calendar | **Leave calendar** | "Team" overload |
| Payroll | Settlements | **Full & final** | the term Indian HR uses (F&F) |
| Performance | Cycles / Team | **Review cycles / My team's reviews** | "Team" overload |
| Settings | Accounts | **Connected accounts** | clash with CRM |

URLs don't change, so bookmarks keep working. Breadcrumbs, ⌘K and the sidebar all read from `navConfig.ts`, so one edit renames a page everywhere.

**Website alignment.** Every sidebar name should appear on its website product page. Two copy edits are needed in `rhinontech-site/content/products.ts`:
- the "HR" product line names Employees and Hiring;
- "Chat & Meetings" stays the product, covering the app's Chat and Meetings items.

These are listed, not made, on this branch.

## 6. What we have, and what to add

### 6.1 Verified today (per profile)

| Profile | Strong | Usable | Thin or missing |
|---|---|---|---|
| Sell | CRM (leads, companies, deals board, stages, reports, saved views, duplicates, import, visit history); AI Agent (training, RAG answers, live chat and hand-off, tickets, help center, pop-ups, visitor calls) | Outreach (AI drafts with approval, sequences with branches, LinkedIn posts); Inbox | Inbox has no assignment, and `InboxConversation` is unused; no quotes; no WhatsApp |
| Deliver | Projects (list, board, calendar, Gantt, sprints, subtasks, dependencies, recurrence, client portal, client requests → tasks, deal → project) | Chat, Meetings, Docs | `TimeEntry` exists with no UI; no project templates; portal has no comments; no invoices |
| People | Hiring (openings, candidates, rounds, interviews, feedback), offer letters and NDA e-signing, documents and requests | Attendance and leave, performance cycles, payroll runs, payslips, reimbursements | No holiday calendar or announcements (no model); no assets; payroll has no statutory filings |

Sources: the launch review §2.3 scorecard, plus the models under `rhinontech/backend/src/models` (`Hiring.ts`, `Document.ts`, `Task.ts`, `ClientRequest.ts`, `Sprint.ts`, `Payroll.ts`, `ReviewSubmission.ts`).

### 6.2 What to add, ranked

Each item is ranked by how much it completes a profile's daily loop:

| Rank | Profile | Item | Effort | Why |
|---|---|---|---|---|
| 1 | People | Holiday calendar | S | Every Indian HR team needs it, and it changes leave counts |
| 2 | Deliver | Time tracking screen (the API and `TimeEntry` exist) | S–M | Agencies bill by time; half-built today |
| 3 | Sell | Shared inbox assignment (launch review G2.3) | M | Closes a live claim gap |
| 4 | All | Mobile Home tabs reading the same summary | M | Keka's and greytHR's weakest point is mobile |
| 5 | Sell | Quotes with e-sign, reusing HR's e-signing | M | Agencies send proposals before every deal |
| 6 | People | Full & final payslip, relieving letters | M | Offboarding phases 2–3 are already planned |
| 7 | Deliver | Project templates, portal comments | M | Repeat work for agencies |
| 8 | All | AI daily brief per tab, reusing the `summarizeWorkDay` pattern in `services/daySummary.ts` | S–M | HubSpot's "daily brief", from data we already have |
| Later | — | WhatsApp, invoicing, shift roster, statutory payroll | L | Need a team and partners, and payroll compliance is the specialists' moat (G3.1) |

The launch review's rule still stands: no new modules before Tier 0 and Tier 1 are closed. This list is a roadmap; none of it is on this branch.

## 7. Competitors: what they do, where users complain, how we win

| Product | Signup and Home | Where users complain | Our answer |
|---|---|---|---|
| Zoho One | Onboarding tour → pick a category and apps. Everyone lands in a Personal space; functional spaces (Sales, HR…) appear by role | Apps feel uneven ("two tiers below" specialists); interface design hurts usability | One product and one design system. Your Home is your work, not a list of apps |
| Odoo | "Choose your Apps" before the signup form; historically the 2nd app turned on billing | Complex implementation, consultants needed, steep learning curve | Choosing is free and reversible, with no per-app price and no consultant |
| Bitrix24 | First launch asks for a *primary tool*, then reorders the menu; unused items go under "More" | Cluttered, "too many clicks to find the right tool", overkill for small teams | We hide what you didn't pick instead of reordering, and Home opens on actions |
| monday.com | "What would you like to manage?" leads to a starter board; separate products per use case | 3-seat minimum, seats bought in jumps, features gated to higher tiers | All three profiles live in one workspace on one plan |
| ClickUp | A use-case questionnaire builds the workspace | "Overwhelming" is the top review theme (about 930 G2 mentions); onboarding feels long | One question and an optional invite, then a filled Home rather than a blank one |
| Notion | "How do you want to use Notion?" leads to suggested templates, with a live preview | Teams face a blank page | Real queues instead of templates |
| HubSpot | Onboarding plan on Home; "Customize Home" daily brief feeds | Price jumps with contacts, mandatory onboarding fee | The daily brief comes from your role by default, with no setup fee |
| Keka (HR) | An Inbox of approvals with counts in the nav, approve inline | Slow mobile app, rigid configuration | The same one-click approvals, across HR, sales and projects |
| greytHR (HR) | Classic portal menus | "Not intuitive", dated, slow | HR's Home is the work queue, in a calm modern UI |

Sources: Zoho help center (Spaces, Set up Zoho One); Bitrix24 blog and help center (primary tool, menu); monday.com/try; odoo.com/trial; Keka help center (Using the Keka inbox); Notion onboarding teardowns (Appcues, Candu); G2 and Capterra review pages for Zoho One, Odoo, Bitrix24, ClickUp, monday.com, HubSpot, Keka and greytHR (December 2026). Review themes come from the visible summaries and aren't a full count.

## 8. Build phases

| Phase | What | Backend | Admin panel |
|---|---|---|---|
| B1 | Profiles and setup | `config/profiles.ts`; `PUT /home/setup`; `SWITCHABLE_MODULES` derived from profiles | `/[role]/setup` (3 cards, customise, team size, invites); signup → setup; "Tailor" card replaces the goal question |
| B2 | Home tabs | `User.uiPreferences` (JSONB, additive); `services/homeTabs.ts`; `GET /home/summary?tab=`; `PUT /home/preferences` | Tab bar; Sell, Deliver, People and My day rows, glance and shortcuts; inline approvals |
| B3 | "Off" means off | Home queries and ⌘K record search skip switched-off modules | A "switched off" page at the module's URL, with "Turn it on" for the owner; Settings modules grouped by profile |
| B4 | Names | — | `navConfig.ts` labels and page labels; Hiring as its own sidebar item; search keywords |
| B5 | Invite → right Home | Default tab from role (§3.2) | Invites from setup; the invite dialog explains each role's Home |
| B6 | Mobile | — | `rhinontech/mobile` Home shows "Needs you" for the person's tab from the same endpoint, and hides switched-off modules |

### Acceptance criteria

- **Setup.** Given a new owner on step 1, when they choose only People and continue, then `disabledModules` holds every Sell and Deliver key, the sidebar shows only People, and Home opens on the People tab.
- **Skip.** Given a new owner, when they skip, then nothing is switched off and Home shows the "Tailor" card.
- **Default tab.** Given an invited user with the HR role, when they first open Home, then the People tab is selected. After they pick My day, it opens on My day on every device.
- **Inline approve.** Given an HR person on People with a pending leave request, when they press Approve, then the request becomes Approved through `PUT /leave/requests/:id/action`, the row count drops, and the employee is notified as before.
- **Off means off.** Given Payroll is switched off, when anyone opens `/{role}/payroll`, then they see "Payroll is switched off for this workspace", with "Turn it on" for the owner. No Payroll row appears on Home, and no payroll page appears in ⌘K.
- **Permissions.** Rows never show data the person can't open on the module's own screen. Every query uses the same permission checks as that screen.
- **Platform.** The platform workspace never sees setup.

### Edge cases

- **Custom roles:** the tab comes from permissions (§3.2).
- **A saved tab the person can no longer see:** fall back to the default.
- **Owner switches off the only profile a person had:** My day.
- **Seat limit hit during invites:** the 402 message shows on that row only.
- **Legacy `goal` only:** that card is pre-selected.

## 9. Metrics and how to validate

| Metric | Target | Source |
|---|---|---|
| Setup completion (new owners) | ≥ 70%, median under 60 s | `onboarding_completed` / `onboarding_skipped` events |
| Activation: the chosen profile's first key action within 24 h (Sell: first lead; Deliver: first project; People: second person or first leave type) | Above the G1.5 baseline | product events |
| Signup → first key action | Median under 15 min | product events |
| Home row click-through, inline approvals, tab switches | Tracked from day one | `home_row`, `home_inline_action`, `home_tab` events |
| Sidebar "hunting" (3+ sidebar clicks in 20 s with no action) | Down 50% | client events |
| First-click test, the review's 8 tasks, 5 people | ≥ 80% before vs after | moderated test |

## 10. Risks

| Risk | Mitigation |
|---|---|
| Hiding modules hides the suite, so fewer cross-profile upgrades | "Add more to your workspace" in Settings and on Overview; the Deliver row "won deals with no project" shows the hand-off in action |
| The wrong tab for custom roles | Permission rules plus a remembered choice |
| More Home queries on one Node process | Each tab runs only its own queries; counts are independent and fail soft (`safe()`) |
| Inline actions bypassing module rules | Inline buttons call the exact endpoints the Approvals page uses |

## 11. Status

Built on `feat/profile-homes` (branched off `beta`) on 2026-12-05. **Pushed as d4e7fb4 to `origin/feat/profile-homes`; not merged or deployed.**

| Phase | State | What landed |
|---|---|---|
| B1 Setup + registry | Done | `config/profiles.ts` (backend) and `lib/profiles.ts` (admin); `PUT /home/setup`; full-screen `/[role]/setup` page (3 cards, Customise modules, team size, Skip, invite step); signup now lands on `/setup`; the signup form sits on the page instead of in a card |
| B2 Tabbed Home | Done | `GET /home/summary?tab=` runs only the open tab's queries; tabs Overview · My day · Sell · Deliver · People; inline approve/reject; `PUT /home/preferences` remembers the tab (`users.uiPreferences`) |
| B3 Off means off | Done | Home rows, quick actions and ⌘K respect switched-off modules (server and client); module pages show "<Module> is switched off" with "Turn on" for the owner; Settings › Modules has a switch for each profile |
| B4 Renames | Done (admin) | Every register rename applied to menus, sub-navs, breadcrumbs and page titles; old names kept as ⌘K keywords; Hiring is its own sidebar item; URLs unchanged. **Not done:** the website copy (`rhinontech-site`) |
| B5 Invite → right Home | Done | Default tab by role; the invite dialog and setup invite rows say which Home the person lands on |
| B6 Mobile | Partial | Switched-off modules are hidden on mobile (the permission map honours `disabledModules`). **Not done:** mobile Home reading `/home/summary` |

Verified: backend and admin `tsc` pass; the admin `build:test` passes. On a fresh workspace (local DB) the full flow was screenshotted at 1440px: signup → setup → Deliver+People → Sell modules switched off → Home tabs → CRM's "switched off" page. **Not yet:** a 500px pass and an HR or employee login.

Booting the user's :5002 dev server added the nullable `users.uiPreferences` column to the **beta** database (additive).
