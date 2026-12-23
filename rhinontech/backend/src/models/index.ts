import { invalidateIdentityAfterWrite } from "../services/identityCache";
import { Role } from "./Role";
import { Permission } from "./Permission";
import { User } from "./User";
import { InboxConversation } from "./InboxConversation";
import { InboxMessage } from "./InboxMessage";
import { InboxEmail } from "./InboxEmail";
import { Payroll } from "./Payroll";
import { Payslip } from "./Payslip";
import { ReimbursementClaim } from "./ReimbursementClaim";
import { JobOpening, Candidate, Interview } from "./Hiring";
import { CompensationRevision } from "./CompensationRevision";
import { Task } from "./Task";
import { Attendance } from "./Attendance";
import { Project } from "./Project";
import { ClientRequest } from "./ClientRequest";
import { Lead } from "./Lead";
import { CampaignTemplate } from "./CampaignTemplate";
import { Campaign } from "./Campaign";
import { CampaignActivity } from "./CampaignActivity";
import { ContactGroup } from "./ContactGroup";
import { Meeting } from "./Meeting";
import { ContactGroupMember } from "./ContactGroupMember";
import { AttendanceRequest } from "./AttendanceRequest";
import { AttendancePolicy } from "./AttendancePolicy";
import { LeaveType } from "./LeaveType";
import { LeaveBalance } from "./LeaveBalance";
import { LeaveRequest } from "./LeaveRequest";
import { ReviewCycle } from "./ReviewCycle";
import { ReviewGoal } from "./ReviewGoal";
import { ReviewSubmission } from "./ReviewSubmission";
import { Document } from "./Document";
import { LetterTemplate } from "./LetterTemplate";
import { LinkedInToken } from "./LinkedInToken";
import { Subtask } from "./Subtask";
import { TaskComment } from "./TaskComment";
import { TeamChatConversation, TeamChatMember, TeamChatMessage, TeamChatReaction, TeamCallLink } from "./TeamChat";
import { ProjectRepo, RepoCommit, ProjectSecret, RepoAccess, ProjectDaySummary } from "./GitHub";
import { Notification } from "./Notification";
import { TaskTag } from "./TaskTag";
import { Site } from "./Site";
import { Blog } from "./Blog";
import { ServicePage } from "./ServicePage";
import { SolutionPage } from "./SolutionPage";
import { IndustryPage } from "./IndustryPage";
import { ServiceSettings, ServiceProject, ServiceTestimonial } from "./ServiceShared";
import { CaseStudy } from "./CaseStudy";
import { Event } from "./Event";
import { EventGuest } from "./EventGuest";
import { EventEmailTemplate } from "./EventEmailTemplate";
import { EventEnrollmentEmail } from "./EventEnrollmentEmail";
import { EventCertificateTemplate } from "./EventCertificateTemplate";
import { MailboxAddress } from "./MailboxAddress";
import { PageView } from "./PageView";
import { DocsAccess } from "./DocsAccess";
import { Page } from "./Page";
import { PageShare } from "./PageShare";
import { PageAttachment } from "./PageAttachment";
import { Workflow } from "./Workflow";
import { WorkflowEnrollment } from "./WorkflowEnrollment";
import { Visitor } from "./Visitor";
import { GoogleCalendarToken } from "./GoogleCalendarToken";
import { Unsubscribe } from "./Unsubscribe";
import { UsageCounter } from "./UsageCounter";
import { ProductEvent } from "./ProductEvent";
import { AuditLog } from "./AuditLog";
import { Account } from "./Account";
import { PipelineStage } from "./PipelineStage";
import { Deal } from "./Deal";
import { Activity } from "./Activity";
import { SavedView } from "./SavedView";
import { Team } from "./Team";
import { TeamMember } from "./TeamMember";
import { ProjectMember } from "./ProjectMember";
import { WorkflowStatus } from "./WorkflowStatus";
import { TaskDependency } from "./TaskDependency";
import { TaskAttachment } from "./TaskAttachment";
import { FieldDefinition } from "./FieldDefinition";
import { TimeEntry } from "./TimeEntry";
import { TaskActivity } from "./TaskActivity";
import { StartupIdea } from "./StartupIdea";
import { LeadFinderTarget } from "./LeadFinderTarget";
import { BlogTopic } from "./BlogTopic";
import { Deployment } from "./Deployment";
import { Chatbot } from "./Chatbot";
import { ChatbotSource } from "./ChatbotSource";
import { ChatConversation } from "./ChatConversation";
import { ChatMessage } from "./ChatMessage";
import { ChatbotCampaign } from "./ChatbotCampaign";
import { ChatbotTicket } from "./ChatbotTicket";
import { ChatbotTicketMessage } from "./ChatbotTicketMessage";
import { HelpFolder } from "./HelpFolder";
import { HelpArticle } from "./HelpArticle";
import { ConnectedAccount } from "./ConnectedAccount";
import { DeviceToken } from "./DeviceToken";
import { Sprint } from "./Sprint";
import { Organization } from "./Organization";
import { DataTypes, Op } from "sequelize";
import { sequelize } from "../config/database";
import { TENANT_MODELS, installTenantScope, assertTenantColumns } from "./tenantScope";
import { SITE_MODELS, installSiteScope, assertSiteColumns } from "./siteScope";

// RolePermission join table
const RolePermission = sequelize.define(
  "RolePermission",
  {
    roleId: { type: DataTypes.UUID, allowNull: false },
    permissionId: { type: DataTypes.UUID, allowNull: false },
  },
  { tableName: "role_permissions", timestamps: false }
);

// Role <-> Permission
Role.belongsToMany(Permission, { through: RolePermission, foreignKey: "roleId" });
Permission.belongsToMany(Role, { through: RolePermission, foreignKey: "permissionId" });

// User <-> Role
User.belongsTo(Role, { foreignKey: "roleId", as: "role" });
Role.hasMany(User, { foreignKey: "roleId" });

// Inbox
InboxConversation.belongsTo(User, { foreignKey: "assignedToUserId", as: "assignee" });
User.hasMany(InboxConversation, { foreignKey: "assignedToUserId", as: "assignedConversations" });
InboxConversation.hasMany(InboxMessage, { foreignKey: "conversationId", as: "messages", onDelete: "CASCADE" });
InboxMessage.belongsTo(InboxConversation, { foreignKey: "conversationId", as: "conversation" });

// Payroll
Payroll.hasMany(Payslip, { foreignKey: "payrollId", as: "payslips", onDelete: "CASCADE" });
Payslip.belongsTo(Payroll, { foreignKey: "payrollId", as: "payroll" });
Payslip.belongsTo(User, { foreignKey: "userId", as: "employee" });
User.hasMany(Payslip, { foreignKey: "userId", as: "payslips" });
Payroll.belongsTo(User, { foreignKey: "processedById", as: "processedBy" });
ReimbursementClaim.belongsTo(User, { foreignKey: "userId", as: "employee" });
ReimbursementClaim.belongsTo(User, { foreignKey: "reviewedById", as: "reviewer" });
ReimbursementClaim.belongsTo(Payslip, { foreignKey: "payslipId", as: "payslip" });

// Salary revisions / promotions
CompensationRevision.belongsTo(User, { foreignKey: "userId", as: "employee" });
CompensationRevision.belongsTo(User, { foreignKey: "createdById", as: "createdBy" });
CompensationRevision.belongsTo(Document, { foreignKey: "documentId", as: "document" });

// Hiring
JobOpening.hasMany(Candidate, { foreignKey: "openingId", as: "candidates", onDelete: "CASCADE" });
Candidate.belongsTo(JobOpening, { foreignKey: "openingId", as: "opening" });
JobOpening.belongsTo(User, { foreignKey: "hiringManagerId", as: "hiringManager" });
Candidate.hasMany(Interview, { foreignKey: "candidateId", as: "interviews", onDelete: "CASCADE" });
Interview.belongsTo(Candidate, { foreignKey: "candidateId", as: "candidate" });
Interview.belongsTo(User, { foreignKey: "interviewerId", as: "interviewer" });

// Tasks — two separate associations to User
Task.belongsTo(User, { foreignKey: "assigneeId", as: "assignee" });
Task.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(Task, { foreignKey: "assigneeId", as: "assignedTasks" });
User.hasMany(Task, { foreignKey: "createdById", as: "createdTasks" });

// Task self-referencing for blockedById
Task.belongsTo(Task, { foreignKey: "blockedById", as: "blocker" });
Task.hasMany(Task, { foreignKey: "blockedById", as: "blockedTasks" });

// Subtasks
Subtask.belongsTo(Task, { foreignKey: "taskId", as: "task" });
Task.hasMany(Subtask, { foreignKey: "taskId", as: "subtasks", onDelete: "CASCADE" });

// Task Comments
TaskComment.belongsTo(Task, { foreignKey: "taskId", as: "task" });
Task.hasMany(TaskComment, { foreignKey: "taskId", as: "comments", onDelete: "CASCADE" });
TaskComment.belongsTo(User, { foreignKey: "userId", as: "author" });
User.hasMany(TaskComment, { foreignKey: "userId", as: "taskComments" });

// Team chat (internal, Teams-style)
TeamChatConversation.hasMany(TeamChatMember, { foreignKey: "conversationId", as: "members", onDelete: "CASCADE" });
TeamChatMember.belongsTo(TeamChatConversation, { foreignKey: "conversationId", as: "conversation" });
TeamChatMember.belongsTo(User, { foreignKey: "userId", as: "user" });
TeamChatConversation.hasMany(TeamChatMessage, { foreignKey: "conversationId", as: "messages", onDelete: "CASCADE" });
TeamChatMessage.belongsTo(TeamChatConversation, { foreignKey: "conversationId", as: "conversation" });
TeamChatMessage.hasMany(TeamChatReaction, { foreignKey: "messageId", as: "reactions", onDelete: "CASCADE" });
TeamChatReaction.belongsTo(TeamChatMessage, { foreignKey: "messageId", as: "message" });
TeamChatConversation.hasMany(TeamCallLink, { foreignKey: "conversationId", as: "callLinks", onDelete: "CASCADE" });

// GitHub integration (Work)
Project.hasMany(ProjectRepo, { foreignKey: "projectId", as: "repos", onDelete: "CASCADE" });
ProjectRepo.belongsTo(Project, { foreignKey: "projectId", as: "project" });
ProjectRepo.hasMany(RepoCommit, { foreignKey: "projectRepoId", as: "commits", onDelete: "CASCADE" });
RepoCommit.belongsTo(ProjectRepo, { foreignKey: "projectRepoId", as: "repo" });
RepoCommit.belongsTo(Project, { foreignKey: "projectId", as: "project" });
RepoCommit.belongsTo(User, { foreignKey: "userId", as: "author" });
Project.hasMany(ProjectSecret, { foreignKey: "projectId", as: "secrets", onDelete: "CASCADE" });
ProjectSecret.belongsTo(Project, { foreignKey: "projectId", as: "project" });
ProjectSecret.belongsTo(User, { foreignKey: "createdById", as: "creator" });
// Setting a GitHub username claims that person's earlier, unattributed commits —
// matching otherwise only happens as commits arrive.
User.afterSave(async (user, options) => {
  if (!user.changed("githubLogin") || !user.githubLogin) return;
  await RepoCommit.update(
    { userId: user.id },
    { where: { authorLogin: { [Op.iLike]: user.githubLogin }, userId: null }, transaction: options.transaction }
  );
});

// --- Wrike-parity task graph -------------------------------------------------

// Custom statuses (Board columns). projectId null = the company default set.
Task.belongsTo(WorkflowStatus, { foreignKey: "statusId", as: "workflowStatus" });
WorkflowStatus.hasMany(Task, { foreignKey: "statusId", as: "tasks" });
WorkflowStatus.belongsTo(Project, { foreignKey: "projectId", as: "project" });
Project.hasMany(WorkflowStatus, { foreignKey: "projectId", as: "workflowStatuses" });

// Real subitems: a child Task, not a checklist row.
Task.belongsTo(Task, { foreignKey: "parentTaskId", as: "parent" });
Task.hasMany(Task, { foreignKey: "parentTaskId", as: "children" });

// Sprint planning — opt-in iteration a task can be pulled into from the backlog.
Sprint.belongsTo(Project, { foreignKey: "projectId", as: "project" });
Project.hasMany(Sprint, { foreignKey: "projectId", as: "sprints" });
Sprint.belongsTo(Team, { foreignKey: "teamId", as: "team" });
Team.hasMany(Sprint, { foreignKey: "teamId", as: "sprints" });
Sprint.belongsTo(User, { foreignKey: "createdById", as: "creator" });
Task.belongsTo(Sprint, { foreignKey: "sprintId", as: "sprint" });
Sprint.hasMany(Task, { foreignKey: "sprintId", as: "tasks" });

// Gantt dependency graph (supersedes the single blockedById edge).
Task.hasMany(TaskDependency, { foreignKey: "successorId", as: "dependsOn", onDelete: "CASCADE" });
Task.hasMany(TaskDependency, { foreignKey: "predecessorId", as: "blocks", onDelete: "CASCADE" });
TaskDependency.belongsTo(Task, { foreignKey: "predecessorId", as: "predecessor" });
TaskDependency.belongsTo(Task, { foreignKey: "successorId", as: "successor" });

// Files tab
Task.hasMany(TaskAttachment, { foreignKey: "taskId", as: "attachments", onDelete: "CASCADE" });
TaskAttachment.belongsTo(Task, { foreignKey: "taskId", as: "task" });
TaskAttachment.belongsTo(User, { foreignKey: "uploadedById", as: "uploadedBy" });

// Custom field columns
FieldDefinition.belongsTo(Project, { foreignKey: "projectId", as: "project" });
Project.hasMany(FieldDefinition, { foreignKey: "projectId", as: "fieldDefinitions" });
FieldDefinition.belongsTo(User, { foreignKey: "createdById", as: "creator" });

// Task activity feed
Task.hasMany(TaskActivity, { foreignKey: "taskId", as: "activity", onDelete: "CASCADE" });
TaskActivity.belongsTo(Task, { foreignKey: "taskId", as: "task" });
TaskActivity.belongsTo(User, { foreignKey: "userId", as: "actor" });

// Time tracking
Task.hasMany(TimeEntry, { foreignKey: "taskId", as: "timeEntries", onDelete: "CASCADE" });
TimeEntry.belongsTo(Task, { foreignKey: "taskId", as: "task" });
TimeEntry.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(TimeEntry, { foreignKey: "userId", as: "timeEntries" });

// Task Tags
TaskTag.belongsTo(Task, { foreignKey: "taskId", as: "task" });
Task.hasMany(TaskTag, { foreignKey: "taskId", as: "tags", onDelete: "CASCADE" });

// Work projects and client requests
Project.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(Project, { foreignKey: "createdById", as: "createdProjects" });
Task.belongsTo(Project, { foreignKey: "projectId", as: "project" });
Project.hasMany(Task, { foreignKey: "projectId", as: "tasks" });
ClientRequest.belongsTo(Project, { foreignKey: "projectId", as: "project" });
Project.hasMany(ClientRequest, { foreignKey: "projectId", as: "clientRequests" });
ClientRequest.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(ClientRequest, { foreignKey: "createdById", as: "createdClientRequests" });

// Teams — the membership unit behind private/team-scoped projects
Team.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(Team, { foreignKey: "createdById", as: "createdTeams" });
Team.hasMany(TeamMember, { foreignKey: "teamId", as: "members", onDelete: "CASCADE" });
TeamMember.belongsTo(Team, { foreignKey: "teamId", as: "team" });
TeamMember.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(TeamMember, { foreignKey: "userId", as: "teamMemberships" });
Team.belongsToMany(User, { through: TeamMember, foreignKey: "teamId", otherKey: "userId", as: "users" });
User.belongsToMany(Team, { through: TeamMember, foreignKey: "userId", otherKey: "teamId", as: "teams" });

Project.belongsTo(Team, { foreignKey: "teamId", as: "team" });
Team.hasMany(Project, { foreignKey: "teamId", as: "projects" });
Project.belongsTo(User, { foreignKey: "ownerId", as: "owner" });
User.hasMany(Project, { foreignKey: "ownerId", as: "ownedProjects" });

// External collaborators / explicit per-project grants
Project.hasMany(ProjectMember, { foreignKey: "projectId", as: "collaborators", onDelete: "CASCADE" });
ProjectMember.belongsTo(Project, { foreignKey: "projectId", as: "project" });
ProjectMember.belongsTo(User, { foreignKey: "userId", as: "user" });
ProjectMember.belongsTo(User, { foreignKey: "invitedById", as: "invitedBy" });
User.hasMany(ProjectMember, { foreignKey: "userId", as: "projectMemberships" });

// Attendance
Attendance.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(Attendance, { foreignKey: "userId", as: "attendance" });

AttendanceRequest.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(AttendanceRequest, { foreignKey: "userId", as: "requests" });
AttendanceRequest.belongsTo(User, { foreignKey: "processedById", as: "processor" });

AttendancePolicy.belongsTo(User, { foreignKey: "lastUpdatedById", as: "updater" });

// Leave Associations
LeaveType.hasMany(LeaveBalance, { foreignKey: "leaveTypeId", as: "balances" });
LeaveBalance.belongsTo(LeaveType, { foreignKey: "leaveTypeId", as: "leaveType" });
LeaveBalance.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(LeaveBalance, { foreignKey: "userId", as: "leaveBalances" });
LeaveRequest.belongsTo(User, { foreignKey: "userId", as: "user" });
LeaveRequest.belongsTo(User, { foreignKey: "processedById", as: "processor" });
LeaveRequest.belongsTo(LeaveType, { foreignKey: "leaveTypeId", as: "leaveType" });
User.hasMany(LeaveRequest, { foreignKey: "userId", as: "leaveRequests" });

// Performance Associations
ReviewCycle.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(ReviewCycle, { foreignKey: "createdById", as: "createdCycles" });

ReviewGoal.belongsTo(User, { foreignKey: "userId", as: "user" });
ReviewGoal.belongsTo(ReviewCycle, { foreignKey: "cycleId", as: "cycle" });
ReviewGoal.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(ReviewGoal, { foreignKey: "userId", as: "goals" });
ReviewCycle.hasMany(ReviewGoal, { foreignKey: "cycleId", as: "goals" });

ReviewSubmission.belongsTo(ReviewCycle, { foreignKey: "cycleId", as: "cycle" });
ReviewSubmission.belongsTo(User, { foreignKey: "revieweeId", as: "reviewee" });
ReviewSubmission.belongsTo(User, { foreignKey: "reviewerId", as: "reviewer" });
ReviewCycle.hasMany(ReviewSubmission, { foreignKey: "cycleId", as: "submissions" });
User.hasMany(ReviewSubmission, { foreignKey: "revieweeId", as: "reviewsReceived" });
User.hasMany(ReviewSubmission, { foreignKey: "reviewerId", as: "reviewsGiven" });

// Document Associations
Document.belongsTo(User, { foreignKey: "employeeId", as: "employee" });
Document.belongsTo(User, { foreignKey: "uploadedById", as: "uploader" });
User.hasMany(Document, { foreignKey: "employeeId", as: "documents" });

// Letter Templates
LetterTemplate.belongsTo(User, { foreignKey: "updatedById", as: "updatedBy" });

// Outreach Associations
Campaign.belongsTo(CampaignTemplate, { foreignKey: "templateId", as: "template" });
CampaignTemplate.hasMany(Campaign, { foreignKey: "templateId", as: "campaigns" });

Campaign.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(Campaign, { foreignKey: "createdById", as: "createdCampaigns" });

CampaignTemplate.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(CampaignTemplate, { foreignKey: "createdById", as: "createdTemplates" });

Lead.belongsTo(Campaign, { foreignKey: "campaignId", as: "campaign" });
Campaign.hasMany(Lead, { foreignKey: "campaignId", as: "leads" });

CampaignActivity.belongsTo(Lead, { foreignKey: "leadId", as: "lead" });
Lead.hasMany(CampaignActivity, { foreignKey: "leadId", as: "activities" });

CampaignActivity.belongsTo(Campaign, { foreignKey: "campaignId", as: "campaign" });
Campaign.hasMany(CampaignActivity, { foreignKey: "campaignId", as: "activities" });

InboxEmail.belongsTo(Campaign, { foreignKey: "campaignId", as: "campaign" });
Campaign.hasMany(InboxEmail, { foreignKey: "campaignId", as: "inboxEmails" });
InboxEmail.belongsTo(Lead, { foreignKey: "leadId", as: "lead" });
Lead.hasMany(InboxEmail, { foreignKey: "leadId", as: "inboxEmails" });

// Contact Groups (many-to-many over Lead)
Lead.belongsToMany(ContactGroup, { through: ContactGroupMember, foreignKey: "leadId", otherKey: "contactGroupId", as: "groups" });
ContactGroup.belongsToMany(Lead, { through: ContactGroupMember, foreignKey: "contactGroupId", otherKey: "leadId", as: "members" });
ContactGroup.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(ContactGroup, { foreignKey: "createdById", as: "createdContactGroups" });
ContactGroupMember.belongsTo(Lead, { foreignKey: "leadId", as: "lead" });
ContactGroupMember.belongsTo(ContactGroup, { foreignKey: "contactGroupId", as: "group" });

// Content (CMS) Associations
// Sites are brands within one org (rhinonlabs / uppercurve), not tenants.
Site.hasMany(Blog, { foreignKey: "siteId", as: "blogs" });
Blog.belongsTo(Site, { foreignKey: "siteId", as: "site" });
Site.hasMany(CaseStudy, { foreignKey: "siteId", as: "caseStudies" });
CaseStudy.belongsTo(Site, { foreignKey: "siteId", as: "site" });
Site.hasMany(Event, { foreignKey: "siteId", as: "events" });
Event.belongsTo(Site, { foreignKey: "siteId", as: "site" });

Blog.belongsTo(User, { foreignKey: "createdById", as: "author" });
User.hasMany(Blog, { foreignKey: "createdById", as: "blogs" });
CaseStudy.belongsTo(User, { foreignKey: "createdById", as: "author" });
User.hasMany(CaseStudy, { foreignKey: "createdById", as: "caseStudies" });
Event.belongsTo(User, { foreignKey: "createdById", as: "author" });
User.hasMany(Event, { foreignKey: "createdById", as: "events" });

Event.hasMany(EventGuest, { foreignKey: "eventId", as: "guests", onDelete: "CASCADE" });
EventGuest.belongsTo(Event, { foreignKey: "eventId", as: "event" });
EventGuest.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(EventGuest, { foreignKey: "userId", as: "eventRegistrations" });
Event.hasMany(EventEmailTemplate, { foreignKey: "eventId", as: "emailTemplates", onDelete: "CASCADE" });
EventEmailTemplate.belongsTo(Event, { foreignKey: "eventId", as: "event" });
Event.hasMany(EventEnrollmentEmail, { foreignKey: "eventId", as: "enrollmentEmails", onDelete: "CASCADE" });
EventEnrollmentEmail.belongsTo(Event, { foreignKey: "eventId", as: "event" });
Event.hasOne(EventCertificateTemplate, { foreignKey: "eventId", as: "certificateTemplate", onDelete: "CASCADE" });
EventCertificateTemplate.belongsTo(Event, { foreignKey: "eventId", as: "event" });

// Extra addresses (hello@, support@) handed to one employee each.
User.hasMany(MailboxAddress, { foreignKey: "assignedUserId", as: "mailboxAddresses", onDelete: "SET NULL" });
MailboxAddress.belongsTo(User, { foreignKey: "assignedUserId", as: "assignee", onDelete: "SET NULL" });

// Pages (Notion-like docs) Associations
Page.belongsTo(User, { foreignKey: "ownerId", as: "owner" });
User.hasMany(Page, { foreignKey: "ownerId", as: "ownedPages" });
Page.belongsTo(Page, { foreignKey: "parentId", as: "parent" });
Page.hasMany(Page, { foreignKey: "parentId", as: "children" });
Page.hasMany(PageShare, { foreignKey: "pageId", as: "shares", onDelete: "CASCADE" });
PageShare.belongsTo(Page, { foreignKey: "pageId", as: "page" });
PageShare.belongsTo(User, { foreignKey: "userId", as: "user" });
Page.hasMany(PageAttachment, { foreignKey: "pageId", as: "attachments", onDelete: "CASCADE" });
PageAttachment.belongsTo(Page, { foreignKey: "pageId", as: "page" });
PageAttachment.belongsTo(User, { foreignKey: "uploadedById", as: "uploadedBy" });
Workflow.hasMany(WorkflowEnrollment, { foreignKey: "workflowId", as: "enrollments", onDelete: "CASCADE" });
WorkflowEnrollment.belongsTo(Workflow, { foreignKey: "workflowId", as: "workflow" });

// ---------------------------------------------------------------------------
// CRM (Phase 1): Accounts, Deals, Activities
// ---------------------------------------------------------------------------
Account.belongsTo(User, { foreignKey: "ownerId", as: "owner" });
User.hasMany(Account, { foreignKey: "ownerId", as: "ownedAccounts" });

Lead.belongsTo(Account, { foreignKey: "accountId", as: "account" });
Account.hasMany(Lead, { foreignKey: "accountId", as: "contacts" });

Lead.belongsTo(User, { foreignKey: "ownerId", as: "owner" });
User.hasMany(Lead, { foreignKey: "ownerId", as: "ownedLeads" });
Lead.belongsTo(User, { foreignKey: "createdById", as: "createdBy" });
User.hasMany(Lead, { foreignKey: "createdById", as: "createdLeads" });

Deal.belongsTo(Account, { foreignKey: "accountId", as: "account" });
Account.hasMany(Deal, { foreignKey: "accountId", as: "deals" });

Deal.belongsTo(Lead, { foreignKey: "primaryLeadId", as: "primaryLead" });
Lead.hasMany(Deal, { foreignKey: "primaryLeadId", as: "deals" });

Deal.belongsTo(User, { foreignKey: "ownerId", as: "owner" });
User.hasMany(Deal, { foreignKey: "ownerId", as: "ownedDeals" });

Deal.belongsTo(PipelineStage, { foreignKey: "stageId", as: "stage" });
PipelineStage.hasMany(Deal, { foreignKey: "stageId", as: "deals" });

Activity.belongsTo(Lead, { foreignKey: "leadId", as: "lead" });
Lead.hasMany(Activity, { foreignKey: "leadId", as: "timeline" });

Activity.belongsTo(Account, { foreignKey: "accountId", as: "account" });
Account.hasMany(Activity, { foreignKey: "accountId", as: "timeline" });

Activity.belongsTo(Deal, { foreignKey: "dealId", as: "deal" });
Deal.hasMany(Activity, { foreignKey: "dealId", as: "timeline" });

Activity.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(Activity, { foreignKey: "userId", as: "activities" });

SavedView.belongsTo(User, { foreignKey: "createdById", as: "creator" });
User.hasMany(SavedView, { foreignKey: "createdById", as: "savedViews" });

// Won deals handed to delivery
Project.belongsTo(Deal, { foreignKey: "dealId", as: "deal" });
Deal.hasOne(Project, { foreignKey: "dealId", as: "project" });
Project.belongsTo(Account, { foreignKey: "accountId", as: "account" });
Account.hasMany(Project, { foreignKey: "accountId", as: "projects" });

// Follow-up tasks hanging off CRM records
Task.belongsTo(Lead, { foreignKey: "leadId", as: "lead" });
Lead.hasMany(Task, { foreignKey: "leadId", as: "tasks" });
Task.belongsTo(Deal, { foreignKey: "dealId", as: "deal" });
Deal.hasMany(Task, { foreignKey: "dealId", as: "tasks" });
Task.belongsTo(Account, { foreignKey: "accountId", as: "account" });
Account.hasMany(Task, { foreignKey: "accountId", as: "tasks" });

// ---------------------------------------------------------------------------
// Multi-tenancy
// ---------------------------------------------------------------------------
// installTenantScope() injects the organizationId column and the query hooks at
// runtime, so the association loop below can stay generic instead of repeating
// 60 near-identical hasMany lines — and so a model added later cannot quietly
// skip tenancy (assertTenantColumns fails the boot if it does).
installTenantScope();

// Aliased "tenant" rather than "organization": StartupIdea already has an
// `organization` attribute (the company name typed into the /build form), and
// Sequelize refuses an association that shadows a column.
for (const model of TENANT_MODELS) {
  Organization.hasMany(model, { foreignKey: "organizationId" });
  model.belongsTo(Organization, { foreignKey: "organizationId", as: "tenant" });
}

assertTenantColumns();

// ---------------------------------------------------------------------------
// Per-brand (site) scoping
// ---------------------------------------------------------------------------
// The second axis: one workspace, several public brands. Same runtime-injection
// trick as tenancy, but filtering is opt-in — see models/siteScope.ts.
installSiteScope();

for (const model of SITE_MODELS) {
  Site.hasMany(model, { foreignKey: "siteId" });
  // Aliased "site", not "brand": InboxConversation already has a `brand`
  // column (the channel a conversation came in on) and Sequelize refuses an
  // association that shadows one.
  model.belongsTo(Site, { foreignKey: "siteId", as: "site" });
}

assertSiteColumns();

// authenticate() caches the identity it derives from these tables for a few seconds
// (services/identityCache.ts). Any write to them drops the cache, so offboarding and
// role or permission changes still take effect on the very next request.
for (const model of [User, Role, Permission, RolePermission, Organization]) {
  for (const hook of [
    "afterCreate", "afterUpdate", "afterDestroy", "afterUpsert",
    "afterBulkCreate", "afterBulkUpdate", "afterBulkDestroy",
  ] as const) {
    model.addHook(hook, invalidateIdentityAfterWrite);
  }
}

export {
  Organization,
  Role, Permission, RolePermission,
  User,
  InboxConversation, InboxMessage, InboxEmail,
  Payroll, Payslip, ReimbursementClaim,
  JobOpening, Candidate, Interview, CompensationRevision,
  Task,
  Attendance,
  Project,
  ClientRequest,
  Lead,
  CampaignTemplate,
  Campaign,
  CampaignActivity,
  ContactGroup,
  ContactGroupMember,
  Meeting,
  AttendanceRequest,
  AttendancePolicy,
  LeaveType,
  LeaveBalance,
  LeaveRequest,
  ReviewCycle,
  ReviewGoal,
  ReviewSubmission,
  Document,
  LetterTemplate,
  LinkedInToken,
  Subtask,
  TaskComment,
  TeamChatConversation, TeamChatMember, TeamChatMessage, TeamChatReaction, TeamCallLink,
  ProjectRepo, RepoCommit, ProjectSecret, RepoAccess, ProjectDaySummary, Notification,
  TaskTag,
  Site,
  Blog,
  ServicePage,
  SolutionPage,
  IndustryPage,
  ServiceSettings,
  ServiceProject,
  ServiceTestimonial,
  CaseStudy,
  Event,
  EventGuest,
  EventEmailTemplate,
  EventEnrollmentEmail,
  EventCertificateTemplate,
  MailboxAddress,
  PageView,
  DocsAccess,
  Page,
  PageShare,
  PageAttachment,
  Workflow,
  WorkflowEnrollment,
  Visitor,
  GoogleCalendarToken,
  Unsubscribe,
  UsageCounter,
  ProductEvent,
  AuditLog,
  Account,
  PipelineStage,
  Deal,
  Activity,
  SavedView,
  Team,
  TeamMember,
  ProjectMember,
  WorkflowStatus,
  TaskDependency,
  TaskAttachment,
  FieldDefinition,
  TimeEntry,
  TaskActivity,
  StartupIdea,
  LeadFinderTarget,
  BlogTopic,
  Deployment,
  Chatbot,
  ChatbotSource,
  ChatConversation,
  ChatMessage,
  ChatbotCampaign,
  ChatbotTicket,
  ChatbotTicketMessage,
  HelpFolder,
  HelpArticle,
  ConnectedAccount,
  DeviceToken,
  Sprint,
};

export async function syncDatabase(force = false) {
  try {
    // Pre-sync migration: Ensure new event columns exist with safe defaults and backfill legacy rows
    // This prevents Postgres 23502 (NOT NULL constraint violation) when adding columns to existing tables with rows
    await sequelize.query(`
      DO $$
      DECLARE
        r RECORD;
      BEGIN
        IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'events') THEN
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventSlug" VARCHAR(255);
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventTitle" VARCHAR(255);
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventSubtitle" VARCHAR(255);
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventStartDate" VARCHAR(255) DEFAULT '';
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventEndDate" VARCHAR(255) DEFAULT '';
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventStartTime" VARCHAR(255);
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventEndTime" VARCHAR(255);
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "speakers" JSONB DEFAULT '[]'::jsonb;
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "numberOfAttendees" INTEGER DEFAULT 0;
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventCreativeUrl" TEXT;
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "isPublished" BOOLEAN DEFAULT false;
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventCategory" VARCHAR(255) DEFAULT 'Normal';
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "location" TEXT;
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "locationType" TEXT;
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "eventDetails" JSONB DEFAULT '{}'::jsonb;
          ALTER TABLE public.events ADD COLUMN IF NOT EXISTS "canAcceptResponse" BOOLEAN DEFAULT false;

          -- Drop NOT NULL from all columns except id, createdAt, updatedAt
          -- so new event creation never violates legacy blog-like constraints (publishedAt, authorName, domain, readTime, etc.)
          FOR r IN 
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_schema = 'public' 
              AND table_name = 'events' 
              AND is_nullable = 'NO' 
              AND column_name NOT IN ('id', 'createdAt', 'updatedAt')
          LOOP
            EXECUTE 'ALTER TABLE public.events ALTER COLUMN "' || r.column_name || '" DROP NOT NULL;';
          END LOOP;

          IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'events' AND column_name = 'slug') THEN
            UPDATE public.events SET "eventSlug" = slug WHERE ("eventSlug" IS NULL OR "eventSlug" = '') AND slug IS NOT NULL;
          END IF;
          IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'events' AND column_name = 'title') THEN
            UPDATE public.events SET "eventTitle" = title WHERE ("eventTitle" IS NULL OR "eventTitle" = '') AND title IS NOT NULL;
          END IF;
          UPDATE public.events SET "eventSlug" = id::text WHERE "eventSlug" IS NULL OR "eventSlug" = '';
          UPDATE public.events SET "eventTitle" = 'Untitled Event' WHERE "eventTitle" IS NULL OR "eventTitle" = '';
        END IF;
      END $$;
    `);
  } catch (preSyncErr) {
    console.warn("[syncDatabase] Pre-sync migration check:", preSyncErr);
  }

  // Sequelize only changes existing columns when drops are allowed, so with
  // drop: false a model switching to allowNull: true never reaches the table.
  // leads.email went optional for website enquiries that leave only a phone.
  try {
    const [stillRequired] = await sequelize.query(
      `SELECT 1 FROM information_schema.columns
       WHERE table_schema = 'public' AND table_name = 'leads' AND column_name = 'email' AND is_nullable = 'NO'`
    );
    if (stillRequired.length) {
      await sequelize.transaction(async (t) => {
        // Give up rather than queue behind a long transaction on a live table.
        await sequelize.query(`SET LOCAL lock_timeout = '5s'`, { transaction: t });
        await sequelize.query(`ALTER TABLE public.leads ALTER COLUMN email DROP NOT NULL`, { transaction: t });
      });
      console.log("[syncDatabase] leads.email now accepts empty values");
    }
  } catch (err) {
    console.warn("[syncDatabase] Could not make leads.email optional:", err);
  }

  // alter: { drop: false } — adds new columns/tables but never drops constraints,
  // avoiding the SequelizeUnknownConstraintError on PostgreSQL when FK constraints
  // don't already exist and Sequelize tries to DROP them before re-adding.
  await sequelize.sync({ force, alter: { drop: false } });
}
