/**
 * Illustrative product UIs for the hero showcase (desktop dashboard + companion phone app).
 * These are sample interfaces in the styles we build, not client data: brand names are
 * invented and every number is placeholder UI content.
 */

export type ShowcaseIcon =
  | 'dashboard' | 'users' | 'file' | 'truck' | 'shield' | 'chart' | 'clock' | 'alert'
  | 'heart' | 'calendar' | 'pill' | 'stethoscope' | 'wallet' | 'card' | 'repeat' | 'bot'
  | 'workflow' | 'check' | 'wrench' | 'map';

export interface IndustryShowcase {
  id: string;
  label: string;
  accent: string;
  accentSoft: string;
  brand: string;
  dashboard: {
    title: string;
    nav: { label: string; icon: ShowcaseIcon }[];
    activeNav: number;
    kpi: { label: string; value: string; caption: string; up: boolean };
    line: { title: string; points: number[]; tooltipLabel: string; tooltipValue: string };
    bars: { title: string; current: number[]; previous: number[]; stat: string; caption: string };
    donut: { title: string; pct: number; legend: [string, string] };
  };
  phone: {
    title: string;
    meta: [string, string];
    gauge: { value: string; caption: string; pct: number };
    stats: { value: string; label: string; pct: number }[];
    rows: { label: string; value: string }[];
    task: { kicker: string; title: string; detail: string; action: string };
    tiles: { label: string; icon: ShowcaseIcon }[];
  };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const SHOWCASE_MONTHS = MONTHS;

export const INDUSTRY_SHOWCASES: IndustryShowcase[] = [
  {
    id: 'logistics',
    label: 'Logistics',
    accent: '#1C2BFF',
    accentSoft: '#E8EBFF',
    brand: 'Haulwise',
    dashboard: {
      title: 'Fleet Compliance',
      nav: [
        { label: 'Dashboard', icon: 'dashboard' },
        { label: 'Drivers', icon: 'users' },
        { label: 'Documents', icon: 'file' },
        { label: 'Equipment', icon: 'truck' },
        { label: 'Safety', icon: 'shield' },
        { label: 'HOS Logs', icon: 'clock' },
        { label: 'Incidents', icon: 'alert' },
        { label: 'Risk Analysis', icon: 'chart' },
      ],
      activeNav: 0,
      kpi: { label: 'Risk Factor Score', value: '0.018', caption: 'forecast change in fleet risk by month end', up: true },
      line: { title: 'Risk Factor', points: [52, 48, 55, 50, 58, 54, 61, 57, 66, 63, 70, 74], tooltipLabel: 'Aug 2026', tooltipValue: '0.108' },
      bars: { title: 'Violations', current: [40, 62, 34, 48, 30, 58, 44, 50, 38, 56, 60, 42], previous: [28, 40, 22, 30, 20, 36, 30, 32, 26, 34, 38, 28], stat: '-28%', caption: 'fewer violations than last year' },
      donut: { title: 'Inspections', pct: 78, legend: ['Passed', 'Pending'] },
    },
    phone: {
      title: 'Driver',
      meta: ['Shift · 8 hours', 'Wed, 28 May'],
      gauge: { value: '6h 20m', caption: 'Drive time left today', pct: 62 },
      stats: [
        { value: '2h', label: 'Drive', pct: 30 },
        { value: '15m', label: 'Break', pct: 50 },
        { value: '24h', label: 'Cycle', pct: 80 },
      ],
      rows: [
        { label: 'Unit', value: '203' },
        { label: 'Trailer 1', value: 'TRL-451' },
        { label: 'Trailer 2', value: 'TRL-452' },
      ],
      task: { kicker: "Today's trip", title: 'TRP-231', detail: 'Dock 4, North Distribution Hub', action: 'Start trip' },
      tiles: [
        { label: 'Documents', icon: 'file' },
        { label: 'Inspection', icon: 'check' },
        { label: 'Maintenance', icon: 'wrench' },
        { label: 'Report incident', icon: 'alert' },
      ],
    },
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    accent: '#0EA5A0',
    accentSoft: '#E2F7F5',
    brand: 'CareLoop',
    dashboard: {
      title: 'Clinic Operations',
      nav: [
        { label: 'Overview', icon: 'dashboard' },
        { label: 'Patients', icon: 'users' },
        { label: 'Appointments', icon: 'calendar' },
        { label: 'AI Scribe', icon: 'stethoscope' },
        { label: 'Prescriptions', icon: 'pill' },
        { label: 'Records', icon: 'file' },
        { label: 'Compliance', icon: 'shield' },
        { label: 'Reports', icon: 'chart' },
      ],
      activeNav: 3,
      kpi: { label: 'Charting Time Saved', value: '3.4h', caption: 'per clinician per week with the AI scribe', up: true },
      line: { title: 'Notes Auto-drafted', points: [20, 26, 31, 35, 42, 47, 51, 58, 62, 66, 71, 78], tooltipLabel: 'Sep 2026', tooltipValue: '1,284' },
      bars: { title: 'Missed Appointments', current: [30, 26, 28, 22, 20, 18, 17, 15, 14, 12, 12, 10], previous: [34, 32, 33, 30, 31, 28, 29, 27, 28, 26, 27, 25], stat: '-42%', caption: 'no-shows after smart reminders' },
      donut: { title: 'Notes Signed', pct: 91, legend: ['Signed', 'Awaiting'] },
    },
    phone: {
      title: 'Patient',
      meta: ['Next visit', 'Thu, 29 May'],
      gauge: { value: '86%', caption: 'Care plan on track', pct: 86 },
      stats: [
        { value: '7.2k', label: 'Steps', pct: 72 },
        { value: '68', label: 'BPM', pct: 55 },
        { value: '7h', label: 'Sleep', pct: 85 },
      ],
      rows: [
        { label: 'Doctor', value: 'Dr. Mehta' },
        { label: 'Clinic', value: 'Room 12' },
        { label: 'Time', value: '10:30' },
      ],
      task: { kicker: 'Upcoming', title: 'Follow-up consult', detail: 'Bring your latest lab report', action: 'Check in' },
      tiles: [
        { label: 'Records', icon: 'file' },
        { label: 'Medication', icon: 'pill' },
        { label: 'Book visit', icon: 'calendar' },
        { label: 'Vitals', icon: 'heart' },
      ],
    },
  },
  {
    id: 'fintech',
    label: 'Fintech',
    accent: '#5B7BFF',
    accentSoft: '#ECEFFF',
    brand: 'Ledgerly',
    dashboard: {
      title: 'Payments & Risk',
      nav: [
        { label: 'Overview', icon: 'dashboard' },
        { label: 'Customers', icon: 'users' },
        { label: 'Payments', icon: 'card' },
        { label: 'Payouts', icon: 'wallet' },
        { label: 'KYC', icon: 'shield' },
        { label: 'Reconciliation', icon: 'repeat' },
        { label: 'Disputes', icon: 'alert' },
        { label: 'Analytics', icon: 'chart' },
      ],
      activeNav: 2,
      kpi: { label: 'Approval Rate', value: '96.8%', caption: 'card payments approved this month', up: true },
      line: { title: 'Processed Volume', points: [30, 34, 33, 40, 44, 42, 50, 55, 53, 61, 66, 72], tooltipLabel: 'Oct 2026', tooltipValue: '$4.2M' },
      bars: { title: 'Fraud Flags', current: [24, 22, 25, 19, 18, 16, 15, 14, 13, 11, 10, 9], previous: [26, 27, 25, 26, 24, 25, 23, 24, 22, 23, 21, 22], stat: '-61%', caption: 'flags after the risk model update' },
      donut: { title: 'KYC Verified', pct: 84, legend: ['Verified', 'In review'] },
    },
    phone: {
      title: 'Wallet',
      meta: ['Balance', 'Updated now'],
      gauge: { value: '$12,480', caption: 'Monthly budget used', pct: 58 },
      stats: [
        { value: '$840', label: 'Spent', pct: 40 },
        { value: '$2.1k', label: 'Saved', pct: 65 },
        { value: '3', label: 'Bills', pct: 30 },
      ],
      rows: [
        { label: 'Card', value: '•••• 4821' },
        { label: 'Limit', value: '$5,000' },
        { label: 'Due', value: '12 Jun' },
      ],
      task: { kicker: 'Pending', title: 'Transfer to Savings', detail: 'Scheduled round-up of $120', action: 'Approve' },
      tiles: [
        { label: 'Send', icon: 'repeat' },
        { label: 'Cards', icon: 'card' },
        { label: 'Bills', icon: 'file' },
        { label: 'Insights', icon: 'chart' },
      ],
    },
  },
  {
    id: 'ai-agents',
    label: 'AI Agents',
    accent: '#1C2BFF',
    accentSoft: '#E8EBFF',
    brand: 'RhinonOS',
    dashboard: {
      title: 'Agent Operations',
      nav: [
        { label: 'Command', icon: 'dashboard' },
        { label: 'Agents', icon: 'bot' },
        { label: 'Workflows', icon: 'workflow' },
        { label: 'Approvals', icon: 'check' },
        { label: 'Documents', icon: 'file' },
        { label: 'Integrations', icon: 'repeat' },
        { label: 'Guardrails', icon: 'shield' },
        { label: 'Audit Log', icon: 'clock' },
      ],
      activeNav: 1,
      kpi: { label: 'Tasks Automated', value: '68%', caption: 'of repetitive ops work handled by agents', up: true },
      line: { title: 'Agent Throughput', points: [18, 22, 28, 30, 37, 41, 46, 52, 57, 61, 68, 75], tooltipLabel: 'Nov 2026', tooltipValue: '9,412' },
      bars: { title: 'Manual Hours', current: [60, 56, 52, 48, 44, 40, 37, 34, 31, 28, 26, 24], previous: [64, 63, 65, 62, 64, 63, 61, 62, 63, 60, 62, 61], stat: '-58%', caption: 'manual hours on automated workflows' },
      donut: { title: 'Human Approvals', pct: 97, legend: ['Approved', 'Escalated'] },
    },
    phone: {
      title: 'Approvals',
      meta: ['Inbox', '4 waiting'],
      gauge: { value: '42', caption: 'Agent actions today', pct: 70 },
      stats: [
        { value: '38', label: 'Done', pct: 90 },
        { value: '4', label: 'Waiting', pct: 20 },
        { value: '0', label: 'Errors', pct: 2 },
      ],
      rows: [
        { label: 'Agent', value: 'FinOps' },
        { label: 'System', value: 'NetSuite' },
        { label: 'Risk', value: 'Low' },
      ],
      task: { kicker: 'Needs approval', title: 'Vendor invoice #8841', detail: 'Variance flagged: tax rate mismatch', action: 'Approve' },
      tiles: [
        { label: 'Agents', icon: 'bot' },
        { label: 'Workflows', icon: 'workflow' },
        { label: 'Audit log', icon: 'clock' },
        { label: 'Escalate', icon: 'alert' },
      ],
    },
  },
];
