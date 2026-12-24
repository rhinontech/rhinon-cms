import { Router, Response } from "express";
import { Campaign, CampaignTemplate, Lead, CampaignActivity, User, InboxEmail, Unsubscribe, Visitor } from "../models";
import { stripTenantKeys } from "../models/tenantScope";
import { authenticate, authorize, AuthRequest } from "../middleware/authenticate";
import { resolveSiteContext } from "../middleware/siteContext";
import { env } from "../config/env";
import { generateAIEmailDraft, generateLinkedInPost, generateTemplateWithAI } from "../services/gemini";
import { isLinkedInPostType } from "../config/linkedInPlaybook";
import { postToLinkedIn } from "../services/linkedin";
import { sendAs } from "../services/emailIdentity";
import { stripHtml, toEmailHtml, BACKEND_URL } from "../services/emailTemplate";
import { Op, fn, col, literal } from "sequelize";
import { normalizeEmail, isValidEmail } from "../utils/email";
import { defaultSenderName, fallbackFromAddress, getCompanyProfile } from "../services/companyProfile";
import { brandSender } from "../services/siteSender";
import { outboundBlockedReason } from "../services/emailVerification";
import { currentOrganizationId, runAsSystem, runForOrg } from "../services/tenantContext";
import { reserveUsage } from "../services/usage";
import { ownWebsiteHosts, personalizeLinks, signVisitRef } from "../services/visitRef";

const router = Router();

// Internal/Cron auth check helper
const isCronAuthorized = (req: any) => {
  const authHeader = req.headers.get?.("Authorization") || req.headers["authorization"];
  return authHeader === `Bearer ${env.cronSecret}`;
};

router.use((req, res, next) => {
  if (req.path === "/cron/run") {
    if (isCronAuthorized(req)) return next();
    // Also allow JWT-authenticated users to trigger manually
    return authenticate(req as AuthRequest, res as Response, next);
  }
  authenticate(req as AuthRequest, res as Response, next);
});

// Brand-split module. No-ops for the cron entry point above, which has no
// tenant and must fire every workspace's campaigns.
router.use(resolveSiteContext);

// GET /campaigns/sender-options - assigned company emails a campaign can send from.
// Sent via SES (domain-verified), so any of these addresses is a real, deliverable "From".
router.get("/sender-options", authorize("outreach:read"), async (_req: AuthRequest, res: Response) => {
  const users = await User.findAll({
    where: { status: "active", companyEmail: { [Op.ne]: null as any } },
    attributes: ["companyEmail", "fullName"],
    order: [["fullName", "ASC"]],
  });
  res.json(users.map((u) => ({ email: u.companyEmail, name: u.fullName })));
});

// GET /campaigns - list all campaigns
router.get("/", authorize("outreach:read"), async (req: AuthRequest, res: Response) => {
  const campaigns = await Campaign.findAll({
    include: [{ model: CampaignTemplate, as: "template", attributes: ["name"] }],
    order: [["createdAt", "DESC"]],
  });

  // Sent / opened / replied per campaign, so the list compares campaigns at a
  // glance. Same rules as GET /:id/stats, in one grouped query rather than one
  // per campaign; a findAll, so the tenant and site hooks still scope it.
  const ids = campaigns.map((c) => c.id);
  const rows = ids.length
    ? ((await Lead.findAll({
        where: { campaignId: { [Op.in]: ids } },
        attributes: [
          "campaignId",
          [fn("COUNT", col("id")), "enrolled"],
          [literal(`COUNT(*) FILTER (WHERE "status" IN ('Emailed','Replied','Bounced'))`), "sent"],
          [literal(`COUNT(*) FILTER (WHERE "emailOpened" = true)`), "opened"],
          [literal(`COUNT(*) FILTER (WHERE "status" = 'Replied')`), "replied"],
          [literal(`COUNT(*) FILTER (WHERE "status" = 'Bounced')`), "bounced"],
        ],
        group: ["campaignId"],
        raw: true,
      })) as unknown as Array<Record<string, string | number>>)
    : [];
  const byCampaign = new Map(rows.map((r) => [String(r.campaignId), r]));
  res.json(
    campaigns.map((c) => {
      const r = byCampaign.get(c.id);
      const n = (key: string) => Number(r?.[key] ?? 0);
      return { ...c.toJSON(), metrics: { enrolled: n("enrolled"), sent: n("sent"), opened: n("opened"), replied: n("replied"), bounced: n("bounced") } };
    })
  );
});

// Channels the engine can actually deliver on. DM/Connection remain in the DB
// enum (enum removal isn't additive-safe) but can no longer be created.
const SUPPORTED_CHANNELS = ["Email", "Cold Email", "LinkedIn Post", "LinkedIn Video", "LinkedIn Article"];
const isEmailChannel = (channel: string) => channel === "Email" || channel === "Cold Email";

// POST /campaigns - create campaign
router.post("/", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const { channel = "Email" } = req.body;
    if (!SUPPORTED_CHANNELS.includes(channel)) {
      res.status(400).json({ message: `Unsupported channel "${channel}". Use one of: ${SUPPORTED_CHANNELS.join(", ")}` });
      return;
    }
    const campaign = await Campaign.create({
      senderEmail: req.user!.companyEmail,
      senderName: req.user!.fullName,
      ...stripTenantKeys(req.body),
      createdById: req.user!.userId,
    });
    res.status(201).json(campaign);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// GET /campaigns/templates - list templates
router.get("/templates", authorize("outreach:read"), async (req: AuthRequest, res: Response) => {
  const templates = await CampaignTemplate.findAll({
    order: [["name", "ASC"]],
  });
  res.json(templates);
});

// POST /campaigns/templates - create template
router.post("/templates", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const template = await CampaignTemplate.create({
      ...stripTenantKeys(req.body),
      createdById: req.user!.userId,
    });
    res.status(201).json(template);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// POST /campaigns/generate - generate AI email draft for a lead
router.post("/generate", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  const { leadId, templateId } = req.body;
  if (!leadId) {
    res.status(400).json({ message: "leadId is required" });
    return;
  }

  try {
    const lead = await Lead.findByPk(leadId);
    if (!lead) {
      res.status(404).json({ message: "Lead not found" });
      return;
    }

    let template = null;
    if (templateId) {
      template = await CampaignTemplate.findByPk(templateId);
    }

    const senderName = req.user!.fullName || (await defaultSenderName());
    const draft = await generateAIEmailDraft(lead, template, "", senderName);
    res.json({ subject: draft.subject, body: draft.body });
  } catch (error: any) {
    res.status(error?.status === 402 ? 402 : 500).json({ message: error.message });
  }
});

// POST /campaigns/:id/enroll - enroll leads
router.post("/:id/enroll", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  const { leadIds } = req.body;
  if (!Array.isArray(leadIds)) {
    res.status(400).json({ message: "leadIds must be an array" });
    return;
  }

  const campaign = await Campaign.findByPk(req.params.id);
  if (!campaign) {
    res.status(404).json({ message: "Campaign not found" });
    return;
  }

  // A campaign is email, so leads captured with only a phone number stay out of it.
  const [enrolled] = await Lead.update(
    { campaignId: campaign.id, status: "Enrolled", aiDraft: null, emailOpened: false, openedAt: null },
    { where: { id: { [Op.in]: leadIds }, email: { [Op.ne]: null } } }
  );
  const skipped = leadIds.length - enrolled;

  await syncCampaignCounts(campaign);

  res.json({
    message: skipped > 0
      ? `${enrolled} leads enrolled; ${skipped} skipped because they have no email address`
      : `${enrolled} leads enrolled`,
    enrolled,
    skipped,
  });
});

// DELETE /campaigns/:id/leads/:leadId - remove a single lead from this campaign
// (unenrolls it back to the general lead pool; does not delete the lead itself).
router.delete("/:id/leads/:leadId", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  const campaign = await Campaign.findByPk(req.params.id);
  if (!campaign) {
    res.status(404).json({ message: "Campaign not found" });
    return;
  }

  const lead = await Lead.findOne({ where: { id: req.params.leadId, campaignId: campaign.id } });
  if (!lead) {
    res.status(404).json({ message: "Lead not found on this campaign" });
    return;
  }

  await lead.update({ campaignId: null, status: "New", aiDraft: null, emailOpened: false, openedAt: null });

  await syncCampaignCounts(campaign);

  res.json({ message: "Lead removed from campaign" });
});

function fillPlaceholders(text: string, lead: any, senderName: string): string {
  return text
    .replace(/\{\{\s*(?:lead\.)?first_?name\s*\}\}/gi, String(lead.name || "").trim().split(/\s+/)[0] || "there")
    .replace(/\{\{\s*(?:lead\.)?name\s*\}\}/gi, lead.name)
    .replace(/\{\{\s*(?:lead\.)?email\s*\}\}/gi, lead.email || "")
    .replace(/\{\{\s*(?:lead\.)?company\s*\}\}/gi, lead.company)
    .replace(/\{\{\s*(?:lead\.)?title\s*\}\}/gi, lead.title || "colleague")
    .replace(/\{\{\s*sender\.name\s*\}\}/gi, senderName)
    .replace(/\[Your Name\]/gi, senderName)
    .replace(/\[your name\]/gi, senderName)
    .replace(/\[Sender Name\]/gi, senderName)
    .replace(/\[AI to fill[^\]]*\]/gi, "");
}

// Statuses that mean "this lead is done with" — nothing further will be sent to
// them, so they no longer hold a campaign open.
const TERMINAL_LEAD_STATUSES = ["Emailed", "Replied", "Bounced", "Unsubscribed"] as const;

// The exact complement of the above: a lead in any of these still owes the
// campaign a send. These two sets must stay in step with the statuses the draft
// and dispatch queries actually select, or a lead can end up pending forever
// while being invisible to every send path ("Enriched" used to do exactly that).
const PENDING_LEAD_STATUSES = ["New", "Enriched", "Enrolled", "Interested"] as const;
// Pending-but-not-yet-drafted — these are what a send turns into "Interested".
const NEEDS_DRAFT_STATUSES = ["New", "Enriched", "Enrolled"] as const;

type DispatchOutcome = { result: "sent" | "skipped" | "failed"; reason?: string; permanent?: boolean };

/**
 * Whether a transport error means "this address will never work" as opposed to
 * "try again later". Getting this wrong in the permanent direction discards a
 * real lead over a throttle or a network blip, so the match stays narrow and
 * anything unrecognised is treated as retryable.
 */
function isPermanentSendError(err: any): boolean {
  const text = `${err?.name || ""} ${err?.message || ""}`.toLowerCase();
  return /invalid|not a valid|malformed|illegal address|does not exist|rejected|blacklist|suppress/.test(text);
}

/**
 * Sends one lead's email and records the outcome.
 *
 * The important guarantee is that this NEVER leaves a lead parked in a pending
 * status. A permanently undeliverable address (a typo'd domain, a trailing dot)
 * used to be swallowed into a console.error, leaving the lead on "Interested"
 * forever — which silently pinned its campaign short of "Completed" with nothing
 * shown anywhere in the UI. Every failure path here now marks the lead terminal
 * and writes an activity row explaining why.
 *
 * "Bounced" is reused as the terminal failure status rather than adding a new
 * enum value: it already means undeliverable, is already excluded from resends,
 * and avoids a Postgres enum migration. The activity row carries the real reason.
 */
/** The person a campaign sends as: the owner of its sender address, else its creator. */
async function campaignSenderId(campaign: Campaign): Promise<string> {
  if (campaign.senderEmail) {
    const owner = await User.findOne({ where: { companyEmail: campaign.senderEmail }, attributes: ["id"] });
    if (owner) return owner.id;
  }
  return campaign.createdById;
}

export async function dispatchLeadEmail(
  campaign: Campaign,
  lead: Lead,
  senderName: string,
  fromEmail: string,
  activityNote: string
): Promise<DispatchOutcome> {
  // permanent -> the lead goes terminal ("Bounced") so it can never pin the
  // campaign open again. transient -> it stays sendable and will be retried,
  // but the failure is recorded and reported rather than swallowed.
  const fail = async (reason: string, permanent: boolean): Promise<DispatchOutcome> => {
    if (permanent) await lead.update({ status: "Bounced" });
    await CampaignActivity.create({
      leadId: lead.id,
      campaignId: campaign.id,
      type: "Other",
      content: permanent
        ? `Outreach email failed permanently for ${lead.email} (marked Bounced): ${reason}`
        : `Outreach email failed for ${lead.email} — will retry on the next send: ${reason}`,
    });
    return { result: "failed", reason, permanent };
  };

  if (!lead.aiDraft) return fail("no draft was generated for this lead", true);

  const email = normalizeEmail(lead.email);
  if (!isValidEmail(email)) return fail(`"${lead.email}" is not a valid email address`, true);
  // A recoverable typo (trailing dot, stray case) is repaired in place so the
  // lead is clean for any future campaign, not just this send.
  if (email !== lead.email) await lead.update({ email: email! });

  // Unverified workspaces cannot send. Transient, so the lead stays sendable and
  // goes out on the next run once the owner confirms their address.
  const blocked = await outboundBlockedReason();
  if (blocked) return fail(blocked, false);

  const isUnsubscribed = await Unsubscribe.findOne({ where: { email: email! } });
  if (isUnsubscribed) {
    await lead.update({ status: "Unsubscribed" });
    await CampaignActivity.create({
      leadId: lead.id,
      campaignId: campaign.id,
      type: "Other",
      content: `Outreach email skipped: ${email} has unsubscribed.`,
    });
    return { result: "skipped", reason: "unsubscribed" };
  }

  // Count this send against the plan's daily allowance. Transient: the lead stays
  // sendable and goes out on a later run once the allowance resets.
  const quotaBlock = await reserveUsage("email");
  if (quotaBlock) return fail(quotaBlock, false);

  const subject = campaign.subject
    ? fillPlaceholders(campaign.subject, lead, senderName)
    : `Optimizing ${lead.company}'s potential`;
  const profile = await getCompanyProfile();
  // Links to our own sites carry this lead's visit code, so a click shows up
  // as their website visit. The Sent-folder copy below keeps the plain draft.
  const trackedBody = personalizeLinks(lead.aiDraft, signVisitRef(lead.id), await ownWebsiteHosts());
  const htmlBody = toEmailHtml(trackedBody, undefined, openTrackingPixelUrl(lead.id, campaign.id), email!, undefined, {
    name: profile.name,
    isPlatform: profile.isPlatform,
    organizationId: profile.organizationId,
    address: profile.address,
  });
  const plainText = stripHtml(lead.aiDraft);

  try {
    // Bulk mail: carries RFC 8058 one-click unsubscribe headers, which Gmail
    // and Yahoo require of bulk senders.
    // Sent as the campaign's sender: their platform address over SES, or the
    // Gmail/Outlook they chose for Campaigns (replies still come back to the
    // platform address, so they land in this campaign's inbox).
    await sendAs(await campaignSenderId(campaign), "campaigns", {
      to: email!,
      platformFrom: fromEmail,
      fromName: senderName,
      subject,
      html: htmlBody,
      text: plainText,
      unsubscribeFor: email!,
    });
  } catch (err: any) {
    return fail(err.message || "send failed", isPermanentSendError(err));
  }

  await InboxEmail.create({
    threadKey: `outreach-${campaign.id}-${lead.id}`,
    folder: "sent",
    fromName: senderName,
    fromEmail,
    toEmails: [email!],
    subject,
    body: lead.aiDraft,
    snippet: plainText.slice(0, 160),
    ownerEmail: fromEmail,
    isRead: true,
    campaignId: campaign.id,
    leadId: lead.id,
    sentAt: new Date(),
  });

  await lead.update({ status: "Emailed", lastActivityAt: new Date() });
  await CampaignActivity.create({
    leadId: lead.id,
    campaignId: campaign.id,
    type: "OutreachSent",
    content: activityNote,
  });

  return { result: "sent" };
}

/**
 * Recomputes leadsTotal/leadsProcessed from the leads themselves.
 *
 * These were previously maintained by incrementing a counter, which drifted out
 * of step with reality whenever a lead was removed or a send partly failed.
 * Deriving them is cheap and self-healing.
 */
export async function syncCampaignCounts(campaign: Campaign): Promise<void> {
  const [leadsTotal, leadsProcessed] = await Promise.all([
    Lead.count({ where: { campaignId: campaign.id } }),
    Lead.count({ where: { campaignId: campaign.id, status: { [Op.in]: [...TERMINAL_LEAD_STATUSES] } } }),
  ]);
  await campaign.update({ leadsTotal, leadsProcessed });
}

// 1x1 open-tracking pixel URL for a given lead's send — hits GET /public/track/open,
// which flips Lead.emailOpened/openedAt and logs a CampaignActivity the first time it loads.
function openTrackingPixelUrl(leadId: string, campaignId: string): string {
  return `${BACKEND_URL}/public/track/open?l=${leadId}&c=${campaignId}`;
}

// POST /campaigns/:id/process — generate AI draft (email or social)
router.post("/:id/process", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await Campaign.findByPk(req.params.id, {
      include: [{ model: CampaignTemplate, as: "template" }],
    });
    if (!campaign) {
      res.status(404).json({ message: "Campaign not found" });
      return;
    }

    const isEmail = isEmailChannel(campaign.channel);

    if (isEmail) {
      const leads = await Lead.findAll({
        where: { campaignId: campaign.id, status: ["Enrolled", "New"] },
      });

      const senderName = campaign.senderName || req.user!.fullName || (await defaultSenderName());
      let processedCount = 0;

      for (const lead of leads) {
        try {
          const rawBody = campaign.body || "Hi {{lead.name}},\n\nWe'd love to connect.\n\nBest,\n{{sender.name}}";
          const draftBody = fillPlaceholders(rawBody, lead, senderName);
          await lead.update({ aiDraft: draftBody, status: "Interested" });
          await CampaignActivity.create({
            leadId: lead.id,
            campaignId: campaign.id,
            type: "DraftGenerated",
            content: "Template draft prepared (mail-merge).",
            generatedContent: draftBody,
          });
          processedCount++;
        } catch (err: any) {
          console.error(`Draft error for lead ${lead.id}:`, err.message);
        }
      }

      await campaign.increment("leadsProcessed", { by: processedCount });
      res.json({ success: true, processed: processedCount, total: leads.length });
    } else {
      // Social / LinkedIn channel — generated against the five-post-type playbook.
      // The body may override the stored post type/topic/facts so the detail page can
      // retype a draft and regenerate in one call.
      // `undefined` means "not sent, use what's stored"; an explicit null means "cleared".
      const pick = <T,>(key: string, stored: T): T => (key in (req.body || {}) ? req.body[key] : stored);
      const postType = pick("postType", campaign.postType);
      if (!isLinkedInPostType(postType)) {
        res.status(400).json({
          message: "Pick one of the five post types (Storytelling, Framework, Contrarian, Case Study, Direct Offer) before generating.",
        });
        return;
      }

      const audience = pick("postAudience", campaign.postAudience);
      const topic = pick("topic", campaign.topic);
      const sourceFacts = pick("sourceFacts", campaign.sourceFacts);

      try {
        const result = await generateLinkedInPost({
          postType,
          audience: audience ?? null,
          topic: topic ?? null,
          sourceFacts: sourceFacts ?? null,
          templateData: (campaign as any).template,
          customPrompt: req.body?.customPrompt ?? null,
        });

        const body = result.hashtags.length ? `${result.post}\n\n${result.hashtags.join(" ")}` : result.post;
        const updates: any = {
          aiDraft: body,
          postType: result.postType,
          objective: result.objective,
          postMeta: {
            hook: result.hook,
            cta: result.cta,
            hashtags: result.hashtags,
            visualSuggestion: result.visualSuggestion,
            inputNeeded: result.inputNeeded,
            generatedAt: new Date().toISOString(),
          },
        };
        updates.postAudience = audience ?? null;
        updates.topic = topic ?? null;
        updates.sourceFacts = sourceFacts ?? null;
        if (!campaign.mediaUrl && (campaign as any).template?.imageUrl) updates.mediaUrl = (campaign as any).template.imageUrl;

        await campaign.update(updates);
        res.json({ success: true, processed: 1, total: 1, post: result, message: "Draft generated." });
      } catch (err: any) {
        res.status(err?.status === 402 ? 402 : 500).json({ message: err?.status === 402 ? err.message : "Failed to generate social draft.", details: err.message });
      }
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// A single line of the live send console. `level` only drives colouring in the
// UI — the message itself is the record of what happened to that lead.
export type SendEvent =
  | { type: "start"; total: number; resend: boolean; from: string; subject: string | null }
  | { type: "log"; level: "info" | "success" | "warn" | "error"; message: string }
  | { type: "progress"; done: number; total: number; sent: number; skipped: number; failed: number }
  | { type: "done"; summary: EmailSendSummary }
  | { type: "error"; message: string };

export type EmailSendSummary = {
  sent: number;
  skipped: number;
  failed: number;
  failures: { email: string; reason: string }[];
  total: number;
  completed: boolean;
};

/**
 * Runs an email campaign send end to end (draft mail-merge, optional resend
 * regeneration, then per-lead dispatch).
 *
 * Extracted from the send route so the plain JSON endpoint and the streaming
 * one execute exactly the same thing — the only difference is that the streamer
 * passes an `onEvent` that forwards each step to the browser as it happens.
 * `onEvent` is best-effort: a dead client must never abort a send that is
 * already delivering real email, so its errors are swallowed.
 */
export async function runEmailSend(
  campaign: Campaign,
  opts: { senderName: string; fromEmail: string; resend: boolean },
  onEvent: (e: SendEvent) => void = () => {}
): Promise<EmailSendSummary> {
  const { senderName, fromEmail, resend } = opts;
  const emit = (e: SendEvent) => {
    try {
      onEvent(e);
    } catch {
      /* a broken pipe must not stop the send */
    }
  };
  const log = (level: "info" | "success" | "warn" | "error", message: string) => emit({ type: "log", level, message });

  const defaultBody = "Hi {{lead.name}},\n\nWe'd love to connect.\n\nBest,\n{{sender.name}}";

  // 1. Auto-generate drafts for any leads that are still Enrolled or missing drafts
  const enrolledLeads = await Lead.findAll({
    where: { campaignId: campaign.id, status: [...NEEDS_DRAFT_STATUSES] },
  });

  if (enrolledLeads.length) log("info", `Preparing drafts for ${enrolledLeads.length} lead(s)…`);

  for (const lead of enrolledLeads) {
    try {
      const draftBody = fillPlaceholders(campaign.body || defaultBody, lead, senderName);
      await lead.update({ aiDraft: draftBody, status: "Interested" });
      await CampaignActivity.create({
        leadId: lead.id,
        campaignId: campaign.id,
        type: "DraftGenerated",
        content: "Template draft prepared (mail-merge).",
        generatedContent: draftBody,
      });
    } catch (err: any) {
      console.error(`Draft error for lead ${lead.id}:`, err.message);
      log("error", `Draft failed for ${lead.email}: ${err.message}`);
    }
  }

  // 1b. Explicit resend: re-run the mail-merge from the campaign's current
  // body/subject for already-emailed leads (so template edits made after the
  // first send actually go out), then queue them back up for dispatch. This
  // overwrites any manual per-lead draft edits made since the last send.
  // Deliberately excludes Bounced/Unsubscribed/Replied — those must never
  // be re-emailed regardless of what the caller asks for.
  if (resend) {
    const emailedLeads = await Lead.findAll({ where: { campaignId: campaign.id, status: "Emailed" } });
    if (emailedLeads.length) log("info", `Regenerating ${emailedLeads.length} draft(s) for resend…`);

    for (const lead of emailedLeads) {
      try {
        const draftBody = fillPlaceholders(campaign.body || defaultBody, lead, senderName);
        await lead.update({ aiDraft: draftBody, status: "Interested", emailOpened: false, openedAt: null });
        await CampaignActivity.create({
          leadId: lead.id,
          campaignId: campaign.id,
          type: "DraftGenerated",
          content: "Draft regenerated from campaign template for resend.",
          generatedContent: draftBody,
        });
      } catch (err: any) {
        console.error(`Resend draft error for lead ${lead.id}:`, err.message);
        log("error", `Draft regeneration failed for ${lead.email}: ${err.message}`);
      }
    }
  }

  // 2. Dispatch emails to all ready leads
  const leads = await Lead.findAll({ where: { campaignId: campaign.id, status: "Interested" } });

  emit({ type: "start", total: leads.length, resend, from: fromEmail, subject: campaign.subject || null });

  let sentCount = 0;
  let skippedCount = 0;
  const failures: { email: string; reason: string }[] = [];

  for (const [i, lead] of leads.entries()) {
    log("info", `[${i + 1}/${leads.length}] Sending to ${lead.email}…`);
    const outcome = await dispatchLeadEmail(
      campaign,
      lead,
      senderName,
      fromEmail,
      "Campaign outreach email delivered by the outreach engine."
    );
    if (outcome.result === "sent") {
      sentCount++;
      log("success", `Sent → ${lead.email}`);
    } else if (outcome.result === "skipped") {
      skippedCount++;
      log("warn", `Skipped ${lead.email} — ${outcome.reason || "not eligible"}`);
    } else {
      failures.push({ email: lead.email ?? "", reason: outcome.reason || "unknown error" });
      console.error(`Send error for lead ${lead.id} (${lead.email}):`, outcome.reason);
      log(
        "error",
        `Failed ${lead.email} — ${outcome.reason || "unknown error"}${outcome.permanent ? " (marked Bounced)" : " (will retry next send)"}`
      );
    }
    emit({
      type: "progress",
      done: i + 1,
      total: leads.length,
      sent: sentCount,
      skipped: skippedCount,
      failed: failures.length,
    });
  }

  await syncCampaignCounts(campaign);
  const completed = await maybeCompleteCampaign(campaign);
  if (completed) log("info", "All enrolled leads handled — campaign marked Completed.");

  const summary: EmailSendSummary = {
    sent: sentCount,
    skipped: skippedCount,
    failed: failures.length,
    failures,
    total: leads.length,
    completed,
  };
  emit({ type: "done", summary });
  return summary;
}

// POST /campaigns/:id/send — send email campaign or publish LinkedIn post
router.post("/:id/send", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await Campaign.findByPk(req.params.id, {
      include: [{ model: CampaignTemplate, as: "template" }],
    });
    if (!campaign) {
      res.status(404).json({ message: "Campaign not found" });
      return;
    }

    const isEmail = isEmailChannel(campaign.channel);

    if (isEmail) {
      const summary = await runEmailSend(campaign, {
        senderName: campaign.senderName || req.user!.fullName || (await defaultSenderName()),
        fromEmail: campaign.senderEmail || req.user!.companyEmail || (await fallbackFromAddress()),
        resend: req.body?.resend === true,
      });

      res.json({ success: true, ...summary });
    } else {
      // Social / LinkedIn broadcast
      let postContent = campaign.aiDraft;
      let mediaUrl = campaign.mediaUrl;

      if (!postContent) {
        const tmpl = (campaign as any).template;
        if (tmpl) {
          postContent = postContent || tmpl.body;
          mediaUrl = mediaUrl || tmpl.imageUrl;
        }
      }

      if (!postContent) {
        res.status(400).json({ message: "No AI draft or template content found for this social post." });
        return;
      }

      // Auto-generate slug for LinkedIn Articles
      let slug = campaign.slug;
      if (!slug && campaign.channel === "LinkedIn Article") {
        slug = campaign.name
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, "")
          .replace(/[\s_-]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }

      try {
        const result = await postToLinkedIn(postContent, mediaUrl ? [mediaUrl] : [], {
          visibility: campaign.visibility || "PUBLIC",
          channel: campaign.channel,
          articleUrl: campaign.articleUrl || undefined,
          mediaTitle: campaign.name || campaign.mediaTitle || undefined,
          mediaDescription: campaign.mediaDescription || undefined,
          campaignId: campaign.id,
          slug: slug || undefined,
          userName: req.user!.fullName || "Prabhat Patra",
          organizationId: campaign.linkedinOrganizationId || null,
        });

        await campaign.update({ platformPostId: result.postId, stage: "Completed", slug: slug || campaign.slug });
        res.json({ success: true, sent: 1, total: 1, message: "Social post successfully published to LinkedIn." });
      } catch (err: any) {
        res.status(500).json({ message: "Failed to publish social post.", details: err.message });
      }
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// POST /campaigns/:id/send/stream — same send as above, streamed as NDJSON so
// the admin panel can show a live console instead of a spinner. Big lists (100+
// leads) take minutes; without this the UI has nothing to show until the very
// end, and a timeout in between looks identical to a failure.
//
// NDJSON over POST rather than SSE/EventSource: auth here is a Bearer token and
// EventSource can't set headers.
router.post("/:id/send/stream", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  // Tells nginx not to buffer the response — without it the whole stream lands
  // in one chunk at the end and the console stays empty the entire send.
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders?.();

  const write = (e: SendEvent) => {
    if (!res.writableEnded) res.write(JSON.stringify({ ...e, ts: new Date().toISOString() }) + "\n");
  };

  try {
    const campaign = await Campaign.findByPk(req.params.id, {
      include: [{ model: CampaignTemplate, as: "template" }],
    });
    if (!campaign) {
      write({ type: "error", message: "Campaign not found" });
      res.end();
      return;
    }
    if (!isEmailChannel(campaign.channel)) {
      write({ type: "error", message: `Live send console is only available for email campaigns (this one is "${campaign.channel}").` });
      res.end();
      return;
    }

    // Rewritten onto the campaign's brand domain, so an Uppercurve campaign
    // leaves as <user>@uppercurve.in rather than the platform domain.
    const fromEmail =
      (await brandSender(campaign.senderEmail || req.user!.companyEmail || (await fallbackFromAddress()), campaign.siteId)) ||
      (await fallbackFromAddress());
    write({ type: "log", level: "info", message: `Campaign "${campaign.name}" — sending as ${fromEmail}` });

    await runEmailSend(
      campaign,
      {
        senderName: campaign.senderName || req.user!.fullName || (await defaultSenderName()),
        fromEmail,
        resend: req.body?.resend === true,
      },
      write
    );
  } catch (err: any) {
    write({ type: "error", message: err.message || "Send failed" });
  } finally {
    res.end();
  }
});

// When every enrolled lead has been dealt with (sent/replied/bounced/…), an email
// campaign is finished — flip it to Completed so it stops showing as Active.
export async function maybeCompleteCampaign(campaign: Campaign): Promise<boolean> {
  if (campaign.stage === "Completed" || !isEmailChannel(campaign.channel)) return false;
  // Counted off the leads themselves rather than campaign.leadsTotal, which can
  // lag behind if a lead was removed after the counter was last written.
  const [total, pending] = await Promise.all([
    Lead.count({ where: { campaignId: campaign.id } }),
    Lead.count({ where: { campaignId: campaign.id, status: { [Op.in]: [...PENDING_LEAD_STATUSES] } } }),
  ]);
  if (total === 0 || pending > 0) return false;
  await campaign.update({ stage: "Completed" });
  return true;
}

// CRON ENGINE: GET /campaigns/cron/run
router.get("/cron/run", async (req, res) => {
  const logs: string[] = [];
  try {
    const { campaignId } = req.query as { campaignId?: string };
    const where: any = { stage: "Active" };
    if (campaignId) where.id = campaignId;

    // Called with the cron secret this sweeps every workspace; called by a
    // signed-in user it is already scoped to theirs.
    const activeCampaigns = currentOrganizationId()
      ? await Campaign.findAll({ where })
      : await runAsSystem("cron:campaigns", () => Campaign.findAll({ where }));

    logs.push(`Found ${activeCampaigns.length} active campaign(s) ready to process.`);

    for (const campaign of activeCampaigns) {
      // Every campaign runs inside its own organization, so its leads, drafts,
      // activity rows and the unsubscribe list it honours are that tenant's.
      const organizationId = (campaign as any).organizationId as string | null;
      const processCampaign = async () => {
        logs.push(`\n--- Processing Campaign: ${campaign.name} ---`);

        // PHASE A: Draft generation — mail-merge only, no AI rewrite
        const enrolledLeads = await Lead.findAll({
          where: {
            campaignId: campaign.id,
            status: [...NEEDS_DRAFT_STATUSES],
            aiDraft: { [Op.or]: [null, ""] } as any,
          },
        });

        const campaignCreator = await User.findByPk(campaign.createdById);
        const senderName = campaign.senderName || campaignCreator?.fullName || (await defaultSenderName());

        for (const lead of enrolledLeads) {
          try {
            const rawBody = campaign.body || "Hi {{lead.name}},\n\nWe'd love to connect.\n\nBest,\n{{sender.name}}";
            const draftBody = fillPlaceholders(rawBody, lead, senderName);

            await lead.update({ aiDraft: draftBody, status: "Interested" });
            await CampaignActivity.create({
              leadId: lead.id,
              campaignId: campaign.id,
              type: "DraftGenerated",
              content: "Template draft prepared (mail-merge).",
              generatedContent: draftBody,
            });
            logs.push(`   [Draft Ready] Template draft for ${lead.email}`);
          } catch (err: any) {
            logs.push(`   [Draft Error] Failed for ${lead.email}: ${err.message}`);
          }
        }

        // PHASE B: Email Dispatch — one-shot, sends the entire ready batch (no daily cap)
        const leadsReadyToSend = await Lead.findAll({
          where: {
            campaignId: campaign.id,
            status: "Interested",
            aiDraft: { [Op.ne]: null } as any,
          },
        });

        // Send from the campaign's chosen sender — SES is domain-verified, so any
        // assigned company email works as a real "From" address.
        // The cron has no ambient brand, so the campaign names its own.
        const fromEmail =
          (await brandSender(campaign.senderEmail || campaignCreator?.companyEmail || (await fallbackFromAddress()), campaign.siteId)) ||
          (await fallbackFromAddress());

        for (const lead of leadsReadyToSend) {
          const outcome = await dispatchLeadEmail(
            campaign,
            lead,
            senderName,
            fromEmail,
            "Automated campaign outreach email delivered."
          );
          if (outcome.result === "sent") logs.push(`   [Email Sent] Delivered to ${lead.email}`);
          else if (outcome.result === "skipped") logs.push(`   [Email Skipped] ${lead.email} is in the unsubscribe list.`);
          else logs.push(
            `   [Email Failed] ${lead.email} — ${outcome.reason}` +
            (outcome.permanent ? " (marked Bounced)" : " (will retry next run)")
          );

        }

        await syncCampaignCounts(campaign);
        const completed = await maybeCompleteCampaign(campaign);
        logs.push(
          completed
            ? `   [Done] All leads processed — campaign marked Completed.`
            : `   [Done] Campaign cycle complete. Staying Active for future runs.`
        );
    
      };
      if (organizationId) await runForOrg(organizationId, processCampaign, { label: "cron:campaign" });
      else await processCampaign();
    }

    res.json({ success: true, logs });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /campaigns/:id/pause — Active → Paused
router.post("/:id/pause", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  const campaign = await Campaign.findByPk(req.params.id);
  if (!campaign) { res.status(404).json({ message: "Campaign not found" }); return; }
  if (campaign.stage !== "Active") {
    res.status(400).json({ message: `Only Active campaigns can be paused (current: ${campaign.stage}).` });
    return;
  }
  await campaign.update({ stage: "Paused" });
  res.json(campaign);
});

// POST /campaigns/:id/resume — Paused/Draft → Active
router.post("/:id/resume", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  const campaign = await Campaign.findByPk(req.params.id);
  if (!campaign) { res.status(404).json({ message: "Campaign not found" }); return; }
  if (campaign.stage !== "Paused" && campaign.stage !== "Draft") {
    res.status(400).json({ message: `Only Paused or Draft campaigns can be activated (current: ${campaign.stage}).` });
    return;
  }
  await campaign.update({ stage: "Active" });
  res.json(campaign);
});

/**
 * POST /campaigns/:id/test — one copy of the campaign email to a test inbox
 * (the caller's own address unless they name another), so the subject, body,
 * variables and layout can be checked before it goes to the whole list.
 *
 * Same sender, mailbox and template as a real send; variables are filled from
 * the first enrolled lead. Nothing about the campaign or its leads changes: no
 * draft, no status, no activity, no tracking pixel, no Sent-folder copy.
 */
router.post("/:id/test", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  const campaign = await Campaign.findByPk(req.params.id);
  if (!campaign) { res.status(404).json({ message: "Campaign not found" }); return; }
  if (!isEmailChannel(campaign.channel)) { res.status(400).json({ message: "Test sends are for email campaigns." }); return; }
  if (!campaign.subject?.trim() || !campaign.body?.trim()) {
    res.status(400).json({ message: "Add a subject and email body first." });
    return;
  }

  const to = normalizeEmail(typeof req.body?.to === "string" && req.body.to.trim() ? req.body.to : req.user!.companyEmail || "");
  if (!to || !isValidEmail(to)) { res.status(400).json({ message: "Enter a valid email address to send the test to." }); return; }

  const blocked = await outboundBlockedReason();
  if (blocked) { res.status(403).json({ message: blocked, code: "EMAIL_NOT_VERIFIED" }); return; }

  const senderName = campaign.senderName || req.user!.fullName || (await defaultSenderName());
  const fromEmail =
    (await brandSender(campaign.senderEmail || req.user!.companyEmail || (await fallbackFromAddress()), campaign.siteId)) ||
    (await fallbackFromAddress());
  const sample =
    (await Lead.findOne({ where: { campaignId: campaign.id }, order: [["createdAt", "ASC"]] })) ??
    { name: (req.user!.fullName || "there").split(" ")[0], email: to, company: "Your Company", title: null };

  const body = fillPlaceholders(campaign.body, sample, senderName);
  const subject = `[Test] ${fillPlaceholders(campaign.subject, sample, senderName)}`;
  const profile = await getCompanyProfile();
  try {
    await sendAs(await campaignSenderId(campaign), "campaigns", {
      to,
      platformFrom: fromEmail,
      fromName: senderName,
      subject,
      html: toEmailHtml(body, undefined, undefined, to, undefined, {
        name: profile.name,
        isPlatform: profile.isPlatform,
        organizationId: profile.organizationId,
        address: profile.address,
      }),
      text: stripHtml(body),
    });
  } catch (err: any) {
    res.status(502).json({ message: err.message || "The test email could not be sent." });
    return;
  }
  res.json({ sentTo: to, from: fromEmail, sampleLead: (sample as any).name });
});

// GET /campaigns/:id/stats — per-campaign funnel + daily activity series
router.get("/:id/stats", authorize("outreach:read"), async (req: AuthRequest, res: Response) => {
  const campaign = await Campaign.findByPk(req.params.id);
  if (!campaign) { res.status(404).json({ message: "Campaign not found" }); return; }

  const leads = await Lead.findAll({
    where: { campaignId: campaign.id },
    attributes: ["id", "status", "aiDraft", "draftApproved", "emailOpened"],
    raw: true,
  });
  const leadIds = leads.map((l: any) => l.id);

  const funnel = {
    enrolled: leads.length,
    drafted: leads.filter((l: any) => l.aiDraft).length,
    approved: leads.filter((l: any) => l.draftApproved).length,
    sent: leads.filter((l: any) => ["Emailed", "Replied", "Bounced"].includes(l.status)).length,
    opened: leads.filter((l: any) => l.emailOpened).length,
    replied: leads.filter((l: any) => l.status === "Replied").length,
    bounced: leads.filter((l: any) => l.status === "Bounced").length,
    // Leads who came to our website through their personalised link.
    visited: await Visitor.count({ distinct: true, col: "leadId", where: { leadId: { [Op.in]: leadIds } } }),
  };

  const since = new Date();
  since.setDate(since.getDate() - 29);
  since.setHours(0, 0, 0, 0);
  const activities = await CampaignActivity.findAll({
    where: { campaignId: campaign.id, timestamp: { [Op.gte]: since } },
    attributes: ["type", "timestamp"],
    raw: true,
  });
  const byDay = new Map<string, { date: string; drafted: number; sent: number; replied: number }>();
  for (const a of activities as any[]) {
    const key = new Date(a.timestamp).toISOString().slice(0, 10);
    const row = byDay.get(key) || { date: key, drafted: 0, sent: 0, replied: 0 };
    if (a.type === "DraftGenerated") row.drafted++;
    else if (a.type === "OutreachSent") row.sent++;
    else if (a.type === "ReplyReceived") row.replied++;
    byDay.set(key, row);
  }
  const series = Array.from(byDay.values()).sort((a, b) => a.date.localeCompare(b.date));

  res.json({ funnel, series });
});

// GET /campaigns/:id/inbox - this campaign's own inbox: every sent email + every
// reply it received, tagged at send/receive time so it's scoped regardless of
// which teammate's mailbox actually received the reply.
router.get("/:id/inbox", authorize("outreach:read"), async (req: AuthRequest, res: Response) => {
  const emails = await InboxEmail.findAll({
    where: { campaignId: req.params.id },
    // emailOpened/openedAt/status drive the inbox's engagement tabs — without
    // them the tab is dependent on whatever lead list the caller happens to hold.
    include: [{ model: Lead, as: "lead", attributes: ["id", "name", "company", "email", "emailOpened", "openedAt", "status"] }],
    order: [["sentAt", "ASC"]],
  });
  res.json(emails);
});

// GET /campaigns/:id - get single campaign
router.get("/:id", authorize("outreach:read"), async (req: AuthRequest, res: Response) => {
  const campaign = await Campaign.findByPk(req.params.id, {
    include: [{ model: CampaignTemplate, as: "template" }],
  });
  if (!campaign) {
    res.status(404).json({ message: "Campaign not found" });
    return;
  }
  res.json(campaign);
});

// PUT /campaigns/:id - update campaign
router.put("/:id", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await Campaign.findByPk(req.params.id);
    if (!campaign) {
      res.status(404).json({ message: "Campaign not found" });
      return;
    }
    await campaign.update(stripTenantKeys(req.body));
    res.json(campaign);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// POST /campaigns/:id/reset - reset campaign to Active and re-enroll leads (for testing)
router.post("/:id/reset", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await Campaign.findByPk(req.params.id);
    if (!campaign) {
      res.status(404).json({ message: "Campaign not found" });
      return;
    }
    await campaign.update({ stage: "Active" });
    await Lead.update(
      { status: "Enrolled", aiDraft: undefined },
      { where: { campaignId: campaign.id } }
    );
    res.json({ message: `Campaign "${campaign.name}" reset to Active. Leads re-enrolled.` });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /campaigns/:id - delete campaign and unenroll its leads
router.delete("/:id", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await Campaign.findByPk(req.params.id);
    if (!campaign) {
      res.status(404).json({ message: "Campaign not found" });
      return;
    }
    // Unenroll leads before deleting
    await Lead.update({ campaignId: null, status: "New", aiDraft: null }, { where: { campaignId: campaign.id } });
    await campaign.destroy();
    res.json({ message: "Campaign deleted" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// POST /campaigns/templates/generate - AI-generate a template from a prompt
router.post("/templates/generate", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  const { prompt, channel } = req.body;
  if (!prompt || !prompt.trim()) {
    res.status(400).json({ message: "prompt is required" });
    return;
  }
  try {
    const result = await generateTemplateWithAI(prompt.trim(), channel || "Email");
    if (result.error) {
      res.status(500).json({ message: result.error });
      return;
    }
    res.json(result);
  } catch (error: any) {
    res.status(error?.status === 402 ? 402 : 500).json({ message: error.message });
  }
});

// GET /campaigns/templates/:id - get single template
router.get("/templates/:id", authorize("outreach:read"), async (req: AuthRequest, res: Response) => {
  const template = await CampaignTemplate.findByPk(req.params.id);
  if (!template) {
    res.status(404).json({ message: "Template not found" });
    return;
  }
  res.json(template);
});

// PUT /campaigns/templates/:id - update template
router.put("/templates/:id", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const template = await CampaignTemplate.findByPk(req.params.id);
    if (!template) {
      res.status(404).json({ message: "Template not found" });
      return;
    }
    await template.update(stripTenantKeys(req.body));
    res.json(template);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /campaigns/templates/:id - delete template
router.delete("/templates/:id", authorize("outreach:write"), async (req: AuthRequest, res: Response) => {
  try {
    const template = await CampaignTemplate.findByPk(req.params.id);
    if (!template) {
      res.status(404).json({ message: "Template not found" });
      return;
    }
    await template.destroy();
    res.json({ message: "Template deleted" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
