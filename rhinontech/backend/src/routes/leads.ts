import { Router, Response } from "express";
import { trackEvent } from "../services/productEvents";
import { canSeeCrmRecord, scopeToOwner } from "../services/crmScope";
import { Lead, Campaign, CampaignActivity, ContactGroup, ContactGroupMember, Account, Deal, PipelineStage, Activity, User, Task, InboxEmail, WorkflowEnrollment } from "../models";
import { findOrCreateAccountForLead } from "./accounts";
import { authenticate, authorizeAny, requirePlatformOrg, AuthRequest } from "../middleware/authenticate";
import { rateLimit } from "../middleware/rateLimit";
import { findLeads } from "../services/leadFinder";
import { verifyFirstWorking } from "../services/emailVerifier";
import { runQueueForOrg } from "../services/leadFinderQueue";
import { LeadFinderTarget } from "../models";
import { currentOrganizationId } from "../services/tenantContext";
import { resolveSiteContext } from "../middleware/siteContext";
import { enrichLeadWithAI } from "../services/gemini";
import { fetchWebsiteText } from "../services/research";
import { sequelize } from "../config/database";
import { Op } from "sequelize";
import { runWorkflowEngineCycle } from "../services/workflowEngine";
import { toCsv, csvFilename } from "../utils/csv";
import { normalizeEmail, isValidEmail } from "../utils/email";

const router = Router();

router.use(authenticate);
// Brand-split module: the [domain] the admin is showing scopes every read below.
router.use(resolveSiteContext);

const OWNER_ATTRS = ["id", "fullName", "companyEmail"];
const LIST_INCLUDES = [
  { model: Campaign, as: "campaign", attributes: ["name"] },
  { model: User, as: "owner", attributes: OWNER_ATTRS },
  { model: User, as: "createdBy", attributes: OWNER_ATTRS },
  { model: Account, as: "account", attributes: ["id", "name", "domain"] },
];

/** "@name", "name" or a profile URL all become the profile URL; blank clears it. */
function normalizeInstagram(input: unknown): string | null {
  const raw = typeof input === "string" ? input.trim() : "";
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^(www\.)?instagram\.com\//i.test(raw)) return `https://${raw}`;
  return `https://instagram.com/${raw.replace(/^@/, "")}`;
}

const readAccess = authorizeAny("crm:read", "outreach:read");
const writeAccess = authorizeAny("crm:write", "outreach:write");

/**
 * Clears everything that points at a set of leads, before they're destroyed.
 *
 * Split by intent rather than blanket-deleting: history that only makes sense
 * against the lead goes away with it, while records that stand on their own —
 * a deal worth real money, a task someone still has to do, an email already in
 * the inbox — survive with the link nulled out.
 */
async function detachLeadReferences(ids: string[], transaction: any) {
  const where = { leadId: { [Op.in]: ids } };

  // Sequential, not Promise.all: a transaction is pinned to one connection, so
  // firing these concurrently would interleave statements on it.

  // Lead-scoped history: meaningless once the lead is gone.
  await Activity.destroy({ where, transaction });
  await CampaignActivity.destroy({ where, transaction });
  await ContactGroupMember.destroy({ where, transaction });

  // Independently meaningful: keep the record, drop the pointer.
  await Deal.update({ primaryLeadId: null }, { where: { primaryLeadId: { [Op.in]: ids } }, transaction });
  await Task.update({ leadId: null }, { where, transaction });
  await InboxEmail.update({ leadId: null }, { where, transaction });
  await WorkflowEnrollment.update({ leadId: null }, { where, transaction });
}

/**
 * Attaches the contact lists each lead belongs to, as `lists: [{ id, name }]`.
 * Loaded separately rather than as a belongsToMany include: an include would
 * break limit/offset paging and, combined with a listId filter, would hide a
 * lead's other lists.
 */
async function withLists(leads: Lead[]): Promise<any[]> {
  const ids = leads.map((l) => l.id);
  if (!ids.length) return [];
  const members = await ContactGroupMember.findAll({
    where: { leadId: { [Op.in]: ids } },
    attributes: ["leadId", "contactGroupId"],
    include: [{ model: ContactGroup, as: "group", attributes: ["id", "name"] }],
  });
  const byLead = new Map<string, { id: string; name: string }[]>();
  for (const m of members as any[]) {
    if (!m.group) continue;
    const list = byLead.get(m.leadId) ?? [];
    list.push({ id: m.group.id, name: m.group.name });
    byLead.set(m.leadId, list);
  }
  return leads.map((l) => ({ ...l.toJSON(), lists: byLead.get(l.id) ?? [] }));
}

// GET /leads - list leads. Supports status/campaignId/listId/source/search filters.
// Pagination (limit/offset) is opt-in: pass `limit` to get `{ rows, count }`;
// omit it to get the legacy plain-array shape used by existing Outreach callers.
router.get("/", readAccess, async (req: AuthRequest, res: Response) => {
  const { status, campaignId, listId, source, search, limit, offset, idsOnly, ownerId, lifecycleStage, accountId } = req.query;
  const where: any = {};

  if (listId) {
    const members = await ContactGroupMember.findAll({ where: { contactGroupId: listId as string }, attributes: ["leadId"] });
    where.id = { [Op.in]: members.map((m) => m.leadId).filter(Boolean) };
  }

  if (status) where.status = status;
  if (campaignId) where.campaignId = campaignId;
  if (source) where.source = source;
  if (ownerId) where.ownerId = ownerId === "unassigned" ? (null as any) : ownerId;
  if (lifecycleStage) where.lifecycleStage = lifecycleStage;
  if (accountId) where.accountId = accountId;
  applySegmentFilters(where, req.query);
  scopeToOwner(req, where);
  if (search) {
    where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { company: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
    ];
  }

  if (idsOnly) {
    const ids = await Lead.findAll({ where, attributes: ["id"], order: [["addedAt", "DESC"]] });
    res.json({ ids: ids.map((l) => l.id) });
    return;
  }

  if (limit) {
    const { rows, count } = await Lead.findAndCountAll({
      where,
      include: LIST_INCLUDES,
      order: [["addedAt", "DESC"]],
      limit: Math.min(parseInt(limit as string, 10) || 50, 200),
      offset: parseInt((offset as string) || "0", 10) || 0,
    });
    res.json({ rows: await withLists(rows), count });
    return;
  }

  const leads = await Lead.findAll({
    where,
    include: LIST_INCLUDES,
    order: [["addedAt", "DESC"]],
  });

  res.json(await withLists(leads));
});

// GET /leads/sources - distinct lead source values, for the CRM filter dropdown
router.get("/sources", readAccess, async (_req: AuthRequest, res: Response) => {
  const rows = await Lead.findAll({
    attributes: [[sequelize.fn("DISTINCT", sequelize.col("source")), "source"]],
    where: { source: { [Op.ne]: null as any } },
    order: [["source", "ASC"]],
    raw: true,
  });
  res.json((rows as any[]).map((r) => r.source).filter(Boolean));
});

/** The text columns a person can be segmented by, and nothing else: the field name goes into SQL. */
export const FACET_FIELDS = ["industry", "location", "source", "emailStatus", "title"] as const;
const asList = (v: unknown): string[] =>
  (Array.isArray(v) ? v : v === undefined ? [] : [v]).filter((x): x is string => typeof x === "string" && x !== "");

/**
 * Segment filters, shared by the list and the CSV export so they can never disagree. `industry` and
 * `emailStatus` take one value or several (repeat the parameter); `title` and `location` match a
 * fragment. They are what make one big import splittable into audiences.
 */
function applySegmentFilters(where: any, q: Record<string, unknown>) {
  const industries = asList(q.industry);
  if (industries.length) where.industry = { [Op.in]: industries };
  const statuses = asList(q.emailStatus);
  if (statuses.length) where.emailStatus = { [Op.in]: statuses };
  if (typeof q.title === "string" && q.title.trim()) where.title = { [Op.iLike]: `%${q.title.trim()}%` };
  if (typeof q.location === "string" && q.location.trim()) where.location = { [Op.iLike]: `%${q.location.trim()}%` };
}

// GET /leads/facets?field=industry — the values in use for one column, with how many leads have each.
// Feeds the segment filters and "split into lists", and counts the whole workspace's book.
router.get("/facets", readAccess, async (req: AuthRequest, res: Response) => {
  const field = String(req.query.field ?? "industry");
  if (!(FACET_FIELDS as readonly string[]).includes(field)) {
    res.status(400).json({ message: `field must be one of: ${FACET_FIELDS.join(", ")}` });
    return;
  }
  const rows = (await Lead.findAll({
    attributes: [[sequelize.col(field), "value"], [sequelize.fn("COUNT", sequelize.col("id")), "count"]],
    where: { [field]: { [Op.and]: [{ [Op.ne]: null }, { [Op.ne]: "" }] } },
    group: [field],
    order: [[sequelize.fn("COUNT", sequelize.col("id")), "DESC"]],
    limit: 500,
    raw: true,
  })) as unknown as { value: string; count: string }[];
  res.json(rows.map((r) => ({ value: r.value, count: Number(r.count) })));
});

// POST /leads - create lead manually
router.post("/", writeAccess, async (req: AuthRequest, res: Response) => {
  try {
    const email = normalizeEmail(req.body?.email);
    if (!isValidEmail(email)) {
      res.status(400).json({ message: `"${req.body?.email}" is not a valid email address.` });
      return;
    }

    const lead = await Lead.create({
      ...req.body,
      instagramUrl: normalizeInstagram(req.body?.instagramUrl),
      email,
      ownerId: req.body?.ownerId ?? req.user!.userId,
      createdById: req.user!.userId,
    });

    // Group the new contact under its company automatically.
    if (!lead.accountId) {
      const account = await findOrCreateAccountForLead(lead, req.user!.userId);
      if (account) await lead.update({ accountId: account.id });
    }

    res.status(201).json(await Lead.findByPk(lead.id, { include: LIST_INCLUDES }));
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// POST /leads/import - bulk import leads (rows already mapped client-side from CSV)
// POST /leads/finder — company name or website → people and likely emails
// (services/leadFinder.ts). Finds only; the admin imports what they want via
// /leads/import. Platform-only, like the rest of lead sourcing.
router.post(
  "/finder",
  writeAccess,
  requirePlatformOrg,
  rateLimit({ name: "lead-finder", windowMs: 60 * 60_000, max: 60 }),
  async (req: AuthRequest, res: Response) => {
    const company = typeof req.body?.company === "string" ? req.body.company.trim().slice(0, 120) : "";
    const website = typeof req.body?.website === "string" ? req.body.website.trim().slice(0, 300) : "";
    if (!company && !website) {
      res.status(400).json({ message: "Give a company name or its website." });
      return;
    }
    try {
      res.json(await findLeads({ company, website }));
    } catch (err: any) {
      res.status(422).json({ message: err?.message || "Couldn't search that company." });
    }
  }
);

// POST /leads/finder/verify — { emails: [main, ...alternatives] } → the first one
// whose mailbox exists, checked without sending anything (services/emailVerifier.ts).
router.post(
  "/finder/verify",
  writeAccess,
  requirePlatformOrg,
  rateLimit({ name: "lead-finder-verify", windowMs: 60 * 60_000, max: 200 }),
  async (req: AuthRequest, res: Response) => {
    const emails = Array.isArray(req.body?.emails)
      ? (req.body.emails as unknown[]).filter((e): e is string => typeof e === "string" && isValidEmail(e.trim())).slice(0, 5)
      : [];
    if (!emails.length) {
      res.status(400).json({ message: "Give at least one email to check." });
      return;
    }
    res.json(await verifyFirstWorking(emails));
  }
);

// ── Lead Finder queue: companies the daily cron works through ────────────

const finderAccess = [writeAccess, requirePlatformOrg] as const;

const domainOf = (input: string): string | null => {
  try {
    const host = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`).hostname.toLowerCase().replace(/^www\./, "");
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) ? host : null;
  } catch {
    return null;
  }
};

// GET /leads/finder/targets — the queue, newest first
router.get("/finder/targets", ...finderAccess, async (_req: AuthRequest, res: Response) => {
  const targets = await LeadFinderTarget.findAll({ order: [["createdAt", "DESC"]], limit: 500 });
  res.json({ targets });
});

// POST /leads/finder/targets — { items: [{ company?, website? }] }, up to 500 at once.
// Companies whose domain is already queued or done are skipped.
router.post("/finder/targets", ...finderAccess, async (req: AuthRequest, res: Response) => {
  const raw: unknown[] = Array.isArray(req.body?.items) ? req.body.items.slice(0, 500) : [];
  const items = raw
    .map((i: any) => {
      const company = typeof i?.company === "string" ? i.company.trim().slice(0, 120) : "";
      const website = typeof i?.website === "string" ? i.website.trim().slice(0, 300) : "";
      const domain = website ? domainOf(website) : null;
      return { company: company || null, website: domain ? `https://${domain}` : null, domain };
    })
    .filter((i) => i.company || i.domain);
  if (!items.length) {
    res.status(400).json({ message: "Add at least one company name or website." });
    return;
  }
  const domains = items.map((i) => i.domain).filter((d): d is string => Boolean(d));
  const existing = domains.length
    ? await LeadFinderTarget.findAll({ where: { domain: { [Op.in]: domains } }, attributes: ["domain"] })
    : [];
  const seen = new Set(existing.map((e) => e.domain));
  const fresh = items.filter((i) => {
    if (!i.domain) return true;
    if (seen.has(i.domain)) return false;
    seen.add(i.domain);
    return true;
  });
  await LeadFinderTarget.bulkCreate(fresh.map((i) => ({ ...i, createdById: req.user!.userId })));
  res.status(201).json({ added: fresh.length, skipped: items.length - fresh.length });
});

// POST /leads/finder/targets/:id/retry — back into the queue
router.post("/finder/targets/:id/retry", ...finderAccess, async (req: AuthRequest, res: Response) => {
  const t = await LeadFinderTarget.findByPk(req.params.id);
  if (!t) {
    res.status(404).json({ message: "Not found" });
    return;
  }
  await t.update({ status: "queued", error: null });
  res.json(t);
});

// DELETE /leads/finder/targets/:id — removes it from the queue (leads already added stay)
router.delete("/finder/targets/:id", ...finderAccess, async (req: AuthRequest, res: Response) => {
  await LeadFinderTarget.destroy({ where: { id: req.params.id } });
  res.json({ ok: true });
});

// POST /leads/finder/run — process the queue now instead of waiting for the morning run
router.post(
  "/finder/run",
  ...finderAccess,
  rateLimit({ name: "lead-finder-run", windowMs: 60 * 60_000, max: 6 }),
  async (_req: AuthRequest, res: Response) => {
    const orgId = currentOrganizationId();
    if (!orgId) {
      res.status(400).json({ message: "No workspace" });
      return;
    }
    runQueueForOrg(orgId).catch((err) => console.error("[Lead Finder] Run failed:", err?.message));
    res.status(202).json({ started: true });
  }
);

router.post("/import", writeAccess, async (req: AuthRequest, res: Response) => {
  try {
    const incoming: any[] = Array.isArray(req.body?.leads) ? req.body.leads : [];
    if (incoming.length === 0) {
      res.status(400).json({ message: "No leads provided" });
      return;
    }

    // Optional: land the imported rows directly into a contact group ("contact list import")
    let targetGroup: ContactGroup | null = null;
    if (req.body?.contactGroupId) {
      targetGroup = await ContactGroup.findByPk(req.body.contactGroupId);
      if (!targetGroup) {
        res.status(404).json({ message: "Contact group not found" });
        return;
      }
    } else if (req.body?.newGroupName && req.body.newGroupName.trim()) {
      [targetGroup] = await ContactGroup.findOrCreate({
        where: { name: req.body.newGroupName.trim() },
        defaults: { name: req.body.newGroupName.trim(), createdById: req.user!.userId },
      });
    }

    const str = (v: any): string | null => {
      const s = (v ?? "").toString().trim();
      return s === "" ? null : s;
    };
    const int = (v: any): number | null => {
      const n = parseInt((v ?? "").toString().replace(/[^0-9]/g, ""), 10);
      return Number.isFinite(n) ? n : null;
    };

    const errors: { row: number; reason: string }[] = [];
    const seenEmails = new Set<string>();
    const cleaned: any[] = [];

    incoming.forEach((raw, i) => {
      const name = str(raw.name);
      const email = normalizeEmail(raw.email);
      if (!email) { errors.push({ row: i + 1, reason: "Missing email" }); return; }
      if (!isValidEmail(email)) { errors.push({ row: i + 1, reason: `Invalid email "${str(raw.email)}"` }); return; }
      if (!name) { errors.push({ row: i + 1, reason: "Missing name" }); return; }

      const key = email;
      if (seenEmails.has(key)) return; // duplicate within the uploaded file
      seenEmails.add(key);

      cleaned.push({
        name,
        email: key,
        company: str(raw.company) ?? "—",
        title: str(raw.title),
        linkedinUrl: str(raw.linkedinUrl),
        instagramUrl: normalizeInstagram(raw.instagramUrl),
        phone: str(raw.phone),
        seniority: str(raw.seniority),
        department: str(raw.department),
        industry: str(raw.industry),
        employeeCount: int(raw.employeeCount),
        location: str(raw.location),
        website: str(raw.website),
        companyLinkedinUrl: str(raw.companyLinkedinUrl),
        emailStatus: str(raw.emailStatus),
        emailConfidence: str(raw.emailConfidence),
        keywords: str(raw.keywords),
        technologies: str(raw.technologies),
        annualRevenue: str(raw.annualRevenue),
        apolloContactId: str(raw.apolloContactId),
        raw: raw.raw && typeof raw.raw === "object" ? raw.raw : null,
        // A list import is labelled by its list, so the CRM can tell campaigns apart.
        source: str(raw.source) ?? (targetGroup ? `List · ${targetGroup.name}` : "CSV Import"),
        status: "New",
        createdById: req.user!.userId,
      });
    });

    // Skip rows that already exist (match on email or Apollo contact id)
    const apolloIds = cleaned.map(c => c.apolloContactId).filter(Boolean) as string[];
    const existing = cleaned.length
      ? await Lead.findAll({
          where: {
            [Op.or]: [
              { email: { [Op.in]: cleaned.map(c => c.email) } },
              ...(apolloIds.length ? [{ apolloContactId: { [Op.in]: apolloIds } }] : []),
            ],
          },
          attributes: ["id", "email", "apolloContactId"],
        })
      : [];
    const existingEmails = new Set(existing.map(e => (e.email || "").toLowerCase()));
    const existingApollo = new Set(existing.map(e => e.apolloContactId).filter(Boolean));

    const toCreate = cleaned.filter(
      c => !existingEmails.has(c.email) && !(c.apolloContactId && existingApollo.has(c.apolloContactId))
    );

    const created = await Lead.bulkCreate(toCreate, { validate: true });
    if (created.length) trackEvent("contacts_imported", req.user!.userId, { count: created.length });

    const allImportedIds = [...created.map(l => l.id), ...existing.map(e => e.id)];

    if (req.body?.campaignId && allImportedIds.length) {
      const campaign = await Campaign.findByPk(req.body.campaignId);
      if (campaign) {
        await Lead.update(
          { campaignId: campaign.id, status: "Enrolled", aiDraft: null },
          { where: { id: { [Op.in]: allImportedIds } } }
        );
        const newTotal = await Lead.count({ where: { campaignId: campaign.id } });
        await campaign.update({ leadsTotal: newTotal });
      }
    }

    let addedToGroup = 0;
    if (targetGroup) {
      // Rows that matched an already-existing lead should still land in the target
      // list, not be silently dropped, so the "list" reflects everything in the CSV.
      if (allImportedIds.length) {
        await ContactGroupMember.bulkCreate(
          allImportedIds.map(leadId => ({ contactGroupId: targetGroup!.id, leadId, addedById: req.user!.userId })),
          { ignoreDuplicates: true }
        );
        addedToGroup = allImportedIds.length;
        runWorkflowEngineCycle().catch((err) => console.error("[Leads Import] Auto-enrollment error:", err));
      }
    }

    res.status(201).json({
      total: incoming.length,
      imported: created.length,
      duplicates: incoming.length - errors.length - created.length,
      invalid: errors.length,
      errors: errors.slice(0, 50),
      ...(targetGroup ? { contactGroupId: targetGroup.id, addedToGroup } : {}),
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

/**
 * GET /leads/duplicates - likely duplicate people.
 *
 * `email` is already unique, so duplicates here mean the same person captured
 * twice under different addresses (work vs personal, a typo, a job change).
 * Grouping is on normalised name + company, which is conservative: it will miss
 * "Bob"/"Robert", and that is the right trade — a merge destroys data, so the
 * suggestion list should under-report rather than over-report.
 */
router.get("/duplicates", readAccess, async (_req: AuthRequest, res: Response) => {
  const leads = await Lead.findAll({
    attributes: ["id", "name", "company", "email", "title", "phone", "status", "lifecycleStage", "addedAt", "lastActivityAt"],
    order: [["addedAt", "ASC"]],
    limit: 20000,
  });

  const norm = (v: string | null | undefined) =>
    (v || "").toLowerCase().replace(/[^a-z0-9]/g, "");

  const groups = new Map<string, any[]>();
  for (const lead of leads) {
    const key = `${norm(lead.name)}|${norm(lead.company)}`;
    if (key === "|") continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(lead.toJSON());
  }

  const duplicates = [...groups.values()]
    .filter((group) => group.length > 1)
    .sort((a, b) => b.length - a.length)
    .slice(0, 200)
    .map((group) => ({
      name: group[0].name,
      company: group[0].company,
      count: group.length,
      leads: group,
    }));

  res.json({ groups: duplicates.length, duplicates });
});

/**
 * POST /leads/merge - fold duplicates into one survivor.
 *
 * The survivor keeps its own non-empty fields and only inherits what it is
 * missing, so a merge can never blank out data that was already there. All
 * history (timeline, campaign log, list membership, deals, tasks, inbox mail)
 * is repointed at the survivor before the losers are deleted — merging must not
 * be a quiet way to lose a conversation.
 */
router.post("/merge", writeAccess, async (req: AuthRequest, res: Response) => {
  const survivorId: string = req.body?.survivorId;
  const mergeIds: string[] = Array.isArray(req.body?.mergeIds) ? req.body.mergeIds : [];

  if (!survivorId || mergeIds.length === 0) {
    res.status(400).json({ message: "Provide survivorId and at least one mergeId" });
    return;
  }
  if (mergeIds.includes(survivorId)) {
    res.status(400).json({ message: "The survivor cannot also be merged away" });
    return;
  }

  try {
    const survivor = await Lead.findByPk(survivorId);
    if (!survivor) {
      res.status(404).json({ message: "Survivor lead not found" });
      return;
    }
    const losers = await Lead.findAll({ where: { id: { [Op.in]: mergeIds } } });
    if (losers.length === 0) {
      res.status(404).json({ message: "No leads to merge" });
      return;
    }

    // Fill only the gaps on the survivor.
    const fillable = [
      "title", "phone", "linkedinUrl", "instagramUrl", "seniority", "department", "industry",
      "location", "website", "companyLinkedinUrl", "annualRevenue", "technologies",
      "keywords", "accountId", "ownerId",
    ] as const;
    const patch: any = {};
    for (const field of fillable) {
      if (survivor[field] == null || survivor[field] === "") {
        const donor = losers.find((l) => l[field] != null && l[field] !== "");
        if (donor) patch[field] = donor[field];
      }
    }
    if (survivor.employeeCount == null) {
      const donor = losers.find((l) => l.employeeCount != null);
      if (donor) patch.employeeCount = donor.employeeCount;
    }

    // Notes are appended, never replaced — they're the human record.
    const extraNotes = losers
      .map((l) => (l.notes || "").trim())
      .filter(Boolean)
      .map((n, i) => `[merged from ${losers[i]?.email}] ${n}`);
    if (extraNotes.length) {
      patch.notes = [survivor.notes, ...extraNotes].filter(Boolean).join("\n");
    }

    const loserIds = losers.map((l) => l.id);

    await sequelize.transaction(async (t) => {
      if (Object.keys(patch).length) await survivor.update(patch, { transaction: t });

      // Repoint history. Sequential on purpose — one connection per transaction.
      await Activity.update({ leadId: survivor.id }, { where: { leadId: { [Op.in]: loserIds } }, transaction: t });
      await CampaignActivity.update({ leadId: survivor.id }, { where: { leadId: { [Op.in]: loserIds } }, transaction: t });
      await InboxEmail.update({ leadId: survivor.id }, { where: { leadId: { [Op.in]: loserIds } }, transaction: t });
      await Task.update({ leadId: survivor.id }, { where: { leadId: { [Op.in]: loserIds } }, transaction: t });
      await Deal.update({ primaryLeadId: survivor.id }, { where: { primaryLeadId: { [Op.in]: loserIds } }, transaction: t });
      await WorkflowEnrollment.update({ leadId: survivor.id }, { where: { leadId: { [Op.in]: loserIds } }, transaction: t });

      // Group membership is a unique (group, lead) pair, so moving it blindly
      // would collide wherever both records were already in the same list.
      const memberships = await ContactGroupMember.findAll({
        where: { leadId: { [Op.in]: loserIds } },
        transaction: t,
      });
      const survivorGroups = new Set(
        (await ContactGroupMember.findAll({ where: { leadId: survivor.id }, transaction: t }))
          .map((m) => m.contactGroupId)
      );
      for (const membership of memberships) {
        if (survivorGroups.has(membership.contactGroupId)) {
          await membership.destroy({ transaction: t });
        } else {
          await membership.update({ leadId: survivor.id }, { transaction: t });
          survivorGroups.add(membership.contactGroupId);
        }
      }

      await Lead.destroy({ where: { id: { [Op.in]: loserIds } }, transaction: t });
    });

    await Activity.create({
      leadId: survivor.id,
      accountId: survivor.accountId,
      userId: req.user!.userId,
      type: "System",
      subject: `Merged ${losers.length} duplicate${losers.length === 1 ? "" : "s"} into this lead`,
      body: losers.map((l) => l.email).join(", "),
      metadata: { mergedEmails: losers.map((l) => l.email) },
    });

    res.json({
      survivorId: survivor.id,
      merged: losers.length,
      fieldsFilled: Object.keys(patch),
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// GET /leads/export.csv - the same filters as the list, as a download.
// Declared before /:id so "export.csv" is never read as a lead id.
router.get("/export.csv", readAccess, authorizeAny("crm:export"), async (req: AuthRequest, res: Response) => {
  const { status, source, search, ownerId, lifecycleStage, accountId } = req.query;
  const where: any = {};
  if (status) where.status = status;
  if (source) where.source = source;
  if (ownerId) where.ownerId = ownerId === "unassigned" ? (null as any) : ownerId;
  if (lifecycleStage) where.lifecycleStage = lifecycleStage;
  if (accountId) where.accountId = accountId;
  applySegmentFilters(where, req.query);
  scopeToOwner(req, where);
  if (search) {
    where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { company: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
    ];
  }

  // Hard ceiling — an unbounded export would happily try to buffer the table.
  const leads = await Lead.findAll({
    where,
    include: [
      { model: User, as: "owner", attributes: OWNER_ATTRS },
      { model: Account, as: "account", attributes: ["name", "domain"] },
    ],
    order: [["addedAt", "DESC"]],
    limit: 10000,
  });

  const csv = toCsv(
    [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "title", label: "Title" },
      { key: "company", label: "Company" },
      { key: "accountName", label: "Account" },
      { key: "phone", label: "Phone" },
      { key: "lifecycleStage", label: "Stage" },
      { key: "status", label: "Outreach status" },
      { key: "ownerName", label: "Owner" },
      { key: "source", label: "Source" },
      { key: "industry", label: "Industry" },
      { key: "location", label: "Location" },
      { key: "website", label: "Website" },
      { key: "linkedinUrl", label: "LinkedIn" },
      { key: "instagramUrl", label: "Instagram" },
      { key: "lastActivityAt", label: "Last activity" },
      { key: "addedAt", label: "Added" },
    ],
    leads.map((l) => {
      const j: any = l.toJSON();
      return {
        ...j,
        accountName: j.account?.name || "",
        ownerName: j.owner?.fullName || "",
        lastActivityAt: j.lastActivityAt ? new Date(j.lastActivityAt).toISOString().slice(0, 10) : "",
        addedAt: j.addedAt ? new Date(j.addedAt).toISOString().slice(0, 10) : "",
      };
    })
  );

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="${csvFilename("leads")}"`);
  res.send(csv);
});

/**
 * POST /leads/bulk-update - apply one change to many leads.
 *
 * Replaces a client-side loop of individual PUTs: assigning 200 leads was 200
 * requests, each also running the owner-change audit lookup. This is three
 * queries regardless of selection size, and still writes the same timeline
 * entries so the audit trail doesn't get a hole in it.
 */
router.post("/bulk-update", writeAccess, async (req: AuthRequest, res: Response) => {
  const ids: string[] = Array.isArray(req.body?.ids) ? req.body.ids : [];
  const patch = req.body?.patch || {};
  if (ids.length === 0) {
    res.status(400).json({ message: "No leads selected" });
    return;
  }

  // Only fields a bulk action should ever touch — never a free-form patch.
  const allowed: any = {};
  if (patch.ownerId !== undefined) allowed.ownerId = patch.ownerId || null;
  if (patch.lifecycleStage !== undefined) allowed.lifecycleStage = patch.lifecycleStage;
  if (Object.keys(allowed).length === 0) {
    res.status(400).json({ message: "Nothing to update" });
    return;
  }

  try {
    const leads = await Lead.findAll({
      where: { id: { [Op.in]: ids } },
      attributes: ["id", "accountId", "ownerId", "lifecycleStage"],
    });
    if (leads.length === 0) {
      res.status(404).json({ message: "No matching leads" });
      return;
    }

    // Resolve owner names once, not per lead.
    let nameById: Map<string, string> | null = null;
    let toLabel = "Unassigned";
    if (allowed.ownerId !== undefined) {
      const involved = [...new Set([...leads.map((l) => l.ownerId), allowed.ownerId].filter(Boolean))] as string[];
      const users = involved.length
        ? await User.findAll({ where: { id: { [Op.in]: involved } }, attributes: OWNER_ATTRS })
        : [];
      nameById = new Map(users.map((u) => [u.id, u.fullName]));
      toLabel = allowed.ownerId ? nameById.get(allowed.ownerId) || "Unknown" : "Unassigned";
    }

    await Lead.update(allowed, { where: { id: { [Op.in]: leads.map((l) => l.id) } } });

    const activities: any[] = [];
    for (const lead of leads) {
      if (allowed.lifecycleStage !== undefined && allowed.lifecycleStage !== lead.lifecycleStage) {
        activities.push({
          leadId: lead.id,
          accountId: lead.accountId,
          userId: req.user!.userId,
          type: "LifecycleChange",
          subject: `${lead.lifecycleStage} \u2192 ${allowed.lifecycleStage}`,
          metadata: { from: lead.lifecycleStage, to: allowed.lifecycleStage, bulk: true },
        });
      }
      if (allowed.ownerId !== undefined && allowed.ownerId !== lead.ownerId) {
        activities.push({
          leadId: lead.id,
          accountId: lead.accountId,
          userId: req.user!.userId,
          type: "OwnerChange",
          subject: `${(lead.ownerId && nameById?.get(lead.ownerId)) || "Unassigned"} \u2192 ${toLabel}`,
          metadata: { from: lead.ownerId, to: allowed.ownerId, bulk: true },
        });
      }
    }
    if (activities.length) await Activity.bulkCreate(activities);

    res.json({ requested: ids.length, updated: leads.length, logged: activities.length });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// POST /leads/bulk-delete - delete many leads by id
router.post("/bulk-delete", writeAccess, async (req: AuthRequest, res: Response) => {
  const ids: string[] = Array.isArray(req.body?.ids) ? req.body.ids : [];
  if (ids.length === 0) {
    res.status(400).json({ message: "No ids provided" });
    return;
  }
  try {
    const deleted = await sequelize.transaction(async (t) => {
      // Dependents first — the FKs have no cascade.
      await detachLeadReferences(ids, t);
      return Lead.destroy({ where: { id: { [Op.in]: ids } }, transaction: t });
    });
    res.json({ deleted });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// GET /leads/:id - get single lead
router.get("/:id", readAccess, async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findByPk(req.params.id, {
    include: [
      { model: Campaign, as: "campaign" },
      { model: CampaignActivity, as: "activities", order: [["timestamp", "DESC"]] },
      { model: User, as: "owner", attributes: OWNER_ATTRS },
      { model: User, as: "createdBy", attributes: OWNER_ATTRS },
      { model: Account, as: "account" },
      { model: Deal, as: "deals", include: [{ model: PipelineStage, as: "stage" }] },
      { model: Task, as: "tasks" },
    ],
  });

  // Out of scope looks the same as missing, so ids can't be probed.
  if (!lead || !canSeeCrmRecord(req, lead.ownerId)) {
    res.status(404).json({ message: "Lead not found" });
    return;
  }

  res.json((await withLists([lead]))[0]);
});

// PUT /leads/:id - update lead
router.put("/:id", writeAccess, async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findByPk(req.params.id);
  if (!lead) {
    res.status(404).json({ message: "Lead not found" });
    return;
  }

  // Only re-validate when the caller actually sends an email; partial updates
  // (status, notes, …) must not trip over an address they never touched.
  const patch = { ...req.body };
  if (patch.instagramUrl !== undefined) patch.instagramUrl = normalizeInstagram(patch.instagramUrl);
  if (patch.email !== undefined) {
    const email = normalizeEmail(patch.email);
    if (email === null) {
      // Website enquiries may leave only a phone number, so a blank email is
      // allowed as long as the lead can still be reached by phone.
      const phone = patch.phone !== undefined ? patch.phone : lead.phone;
      if (!String(phone ?? "").trim()) {
        res.status(400).json({ message: "A lead needs an email address or a phone number." });
        return;
      }
    } else if (!isValidEmail(email)) {
      res.status(400).json({ message: `"${patch.email}" is not a valid email address.` });
      return;
    }
    patch.email = email;
  }

  const before = { lifecycleStage: lead.lifecycleStage, ownerId: lead.ownerId };
  await lead.update(patch);

  // Ownership and qualification changes are the two things a sales manager
  // asks "who did that, and when" about, so both are written to the timeline.
  if (patch.lifecycleStage && patch.lifecycleStage !== before.lifecycleStage) {
    await Activity.create({
      leadId: lead.id,
      accountId: lead.accountId,
      userId: req.user!.userId,
      type: "LifecycleChange",
      subject: `${before.lifecycleStage} \u2192 ${lead.lifecycleStage}`,
      metadata: { from: before.lifecycleStage, to: lead.lifecycleStage },
    });
  }
  if (patch.ownerId !== undefined && patch.ownerId !== before.ownerId) {
    const [fromUser, toUser] = await Promise.all([
      before.ownerId ? User.findByPk(before.ownerId, { attributes: OWNER_ATTRS }) : null,
      lead.ownerId ? User.findByPk(lead.ownerId, { attributes: OWNER_ATTRS }) : null,
    ]);
    await Activity.create({
      leadId: lead.id,
      accountId: lead.accountId,
      userId: req.user!.userId,
      type: "OwnerChange",
      subject: `${fromUser?.fullName || "Unassigned"} \u2192 ${toUser?.fullName || "Unassigned"}`,
      metadata: { from: before.ownerId, to: lead.ownerId },
    });
  }

  res.json(await Lead.findByPk(lead.id, { include: LIST_INCLUDES }));
});

// DELETE /leads/:id - delete lead
router.delete("/:id", writeAccess, async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findByPk(req.params.id);
  if (!lead) {
    res.status(404).json({ message: "Lead not found" });
    return;
  }

  await sequelize.transaction(async (t) => {
    await detachLeadReferences([lead.id], t);
    await lead.destroy({ transaction: t });
  });
  res.json({ message: "Lead deleted" });
});

// POST /leads/:id/enrich - trigger AI enrichment
router.post("/:id/enrich", writeAccess, async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findByPk(req.params.id);
  if (!lead) {
    res.status(404).json({ message: "Lead not found" });
    return;
  }

  try {
    const websiteText = await fetchWebsiteText(lead.website);
    const enrichment = await enrichLeadWithAI(lead.name, lead.company, {
      title: lead.title,
      industry: lead.industry,
      keywords: lead.keywords,
      technologies: lead.technologies,
      website: lead.website,
      websiteText,
    });

    if (enrichment.error) {
      res.status(502).json({ message: "Enrichment failed", detail: enrichment.error });
      return;
    }

    // Log Activity
    await CampaignActivity.create({
      leadId: lead.id,
      campaignId: lead.campaignId,
      type: "Enrichment",
      content: enrichment.potentialPainPoint || "Lead enriched with AI intel",
      generatedContent: JSON.stringify(enrichment),
    });

    // Persist enrichment on the lead so it shows without re-running; bump status if New
    await lead.update({
      enrichment,
      ...(lead.status === "New" ? { status: "Enriched" as const } : {}),
    });

    res.json(enrichment);
  } catch (error: any) {
    res.status(error?.status === 402 ? 402 : 500).json({ message: error.message });
  }
});

/**
 * POST /leads/:id/convert - turn a qualified lead into a deal.
 *
 * This is the step the app previously had no way to express: a won lead was
 * re-typed into a Project by hand. Creating the deal also ensures the lead has
 * an account, and marks it Qualified.
 */
router.post("/:id/convert", writeAccess, async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findByPk(req.params.id);
  if (!lead) {
    res.status(404).json({ message: "Lead not found" });
    return;
  }

  try {
    let accountId = lead.accountId;
    if (!accountId) {
      const account = await findOrCreateAccountForLead(lead, req.user!.userId);
      accountId = account?.id ?? null;
      if (accountId) await lead.update({ accountId });
    }

    const stageId =
      req.body?.stageId ||
      (await PipelineStage.findOne({ where: { type: "Open" }, order: [["position", "ASC"]] }))?.id ||
      null;
    const stage = stageId ? await PipelineStage.findByPk(stageId) : null;

    const deal = await Deal.create({
      title: req.body?.title || `${lead.company} — ${lead.name}`,
      accountId,
      primaryLeadId: lead.id,
      ownerId: req.body?.ownerId || lead.ownerId || req.user!.userId,
      value: req.body?.value ?? 0,
      currency: req.body?.currency || "INR",
      stageId,
      status: stage?.type || "Open",
      expectedCloseDate: req.body?.expectedCloseDate || null,
      source: lead.source,
      notes: req.body?.notes || null,
      createdById: req.user!.userId,
    });

    // Converting is itself a qualification decision, so record it.
    if (lead.lifecycleStage !== "Customer") {
      await lead.update({ lifecycleStage: "Qualified" });
    }

    await Activity.create({
      leadId: lead.id,
      dealId: deal.id,
      accountId,
      userId: req.user!.userId,
      type: "System",
      subject: `Converted to deal: ${deal.title}`,
      metadata: { dealId: deal.id, value: Number(deal.value || 0), currency: deal.currency },
    });

    res.status(201).json(
      await Deal.findByPk(deal.id, {
        include: [
          { model: PipelineStage, as: "stage" },
          { model: Account, as: "account", attributes: ["id", "name", "domain"] },
          { model: Lead, as: "primaryLead", attributes: ["id", "name", "email", "title"] },
          { model: User, as: "owner", attributes: OWNER_ATTRS },
        ],
      })
    );
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

/**
 * POST /leads/bulk-convert - promote several qualified leads to deals at once.
 *
 * This is the bridge between a lead list of thousands and a pipeline of dozens:
 * a board is only useful when it holds the handful of things actually being
 * worked, so leads earn their way onto it rather than all arriving by default.
 *
 * Set-based deliberately — the per-lead findOrCreate loop this replaces would
 * be several round trips per row. Accounts are taken from whatever the lead is
 * already linked to (run Backfill first for that); this never creates them.
 */
router.post("/bulk-convert", writeAccess, async (req: AuthRequest, res: Response) => {
  const ids: string[] = Array.isArray(req.body?.ids) ? req.body.ids : [];
  if (ids.length === 0) {
    res.status(400).json({ message: "No leads selected" });
    return;
  }
  if (ids.length > 200) {
    res.status(400).json({ message: "Convert at most 200 leads at a time" });
    return;
  }

  try {
    const stageId =
      req.body?.stageId ||
      (await PipelineStage.findOne({ where: { type: "Open" }, order: [["position", "ASC"]] }))?.id ||
      null;
    const stage = stageId ? await PipelineStage.findByPk(stageId) : null;

    const leads = await Lead.findAll({ where: { id: { [Op.in]: ids } } });
    if (leads.length === 0) {
      res.status(404).json({ message: "No matching leads" });
      return;
    }

    // A lead that already has an open deal shouldn't get a second one.
    const existing = await Deal.findAll({
      where: { primaryLeadId: { [Op.in]: leads.map((l) => l.id) }, status: "Open" },
      attributes: ["primaryLeadId"],
      raw: true,
    });
    const alreadyOpen = new Set((existing as any[]).map((d) => d.primaryLeadId));

    const toConvert = leads.filter((l) => !alreadyOpen.has(l.id));
    const value = Number(req.body?.value ?? 0) || 0;
    const currency = req.body?.currency || "INR";
    const ownerFallback = req.body?.ownerId || null;

    const deals = await Deal.bulkCreate(
      toConvert.map((lead) => ({
        title: `${lead.company} — ${lead.name}`,
        accountId: lead.accountId,
        primaryLeadId: lead.id,
        ownerId: ownerFallback || lead.ownerId || req.user!.userId,
        value,
        currency,
        stageId,
        status: (stage?.type || "Open") as "Open" | "Won" | "Lost",
        expectedCloseDate: req.body?.expectedCloseDate || null,
        source: lead.source,
        createdById: req.user!.userId,
      })),
      { returning: true }
    );

    // Converting is a qualification decision; record it on each lead's timeline.
    await Activity.bulkCreate(
      deals.map((deal) => ({
        leadId: deal.primaryLeadId,
        dealId: deal.id,
        accountId: deal.accountId,
        userId: req.user!.userId,
        type: "System" as const,
        subject: `Converted to deal: ${deal.title}`,
        metadata: { dealId: deal.id, bulk: true },
      }))
    );

    const promotable = toConvert
      .filter((l) => l.lifecycleStage !== "Customer")
      .map((l) => l.id);
    if (promotable.length) {
      await Lead.update({ lifecycleStage: "Qualified" }, { where: { id: { [Op.in]: promotable } } });
    }

    res.status(201).json({
      requested: ids.length,
      converted: deals.length,
      skipped: leads.length - toConvert.length,
      notFound: ids.length - leads.length,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
