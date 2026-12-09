export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavColumn {
  title: string;
  items: NavLinkItem[];
}

export interface NavPromoCard {
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface MegaMenuConfig {
  id: 'services' | 'solutions' | 'industries' | 'company';
  label: string;
  subtitle: string;
  viewAllHref: string;
  columns: NavColumn[];
  promo: NavPromoCard;
}

export const MEGA_MENUS: MegaMenuConfig[] = [
  {
    id: 'services',
    label: 'Services',
    subtitle: 'AI engineering and product engineering from one team.',
    viewAllHref: '/services',
    columns: [
      {
        title: 'AI DEVELOPMENT',
        items: [
          { label: 'AI Agents', href: '/services/ai-agents' },
          { label: 'AI Integration Services', href: '/services/ai-integration' },
          // { label: 'Generative AI Development', href: '/generative-ai-development' },
          // { label: 'LLM Development Company', href: '/llm-development-company' },
          // { label: 'Enterprise RAG Development', href: '/enterprise-rag-development' },
          // { label: 'AI Chatbot Development', href: '/ai-chatbot-development' },
          // { label: 'AI Consulting Services', href: '/ai-consulting-services' },
          // { label: 'Private AI Deployment', href: '/private-ai-deployment' },
        ],
      },
      {
        title: 'PRODUCT ENGINEERING',
        items: [
          { label: 'Mobile App Development', href: '/mobile-app-development' },
          { label: 'iPhone Application Development', href: '/iphone-application-development' },
          { label: 'Android Application Development', href: '/android-application-development' },
          { label: 'Flutter Application Development', href: '/flutter-application-development' },
          { label: 'Web Application Development', href: '/web-application-development' },
          { label: 'MVP Development', href: '/mvp-development' },
          { label: 'UI/UX Design', href: '/ui-ux-design' },
          { label: 'Custom Software Development', href: '/custom-software-development' },
        ],
      },
      {
        title: 'AI, INTERNAL SYSTEMS & SUPPORT',
        items: [
          { label: 'Internal Tools Development', href: '/services/internal-tools-development' },
          { label: 'Internal Dashboards', href: '/services/internal-dashboards' },
          { label: 'Client Portal Development', href: '/services/client-portal-development' },
          { label: 'Admin Panel Development', href: '/services/admin-panel-development' },
          { label: 'Cloud Application Development', href: '/services/cloud-application-development' },
          { label: 'DevOps Consulting Services', href: '/services/devops-consulting-services' },
          { label: 'QA Services', href: '/services/qa-services' },
          { label: 'API and Systems Integration', href: '/services/api-integration' },
        ],
      },
    ],
    promo: {
      title: 'Not sure where to start?',
      description: 'A Product and AI Discovery Workshop before you commit to a build.',
      bullets: [
        '2 or 4 week engagement',
        'Scope, architecture, fixed estimate',
        'Discovery fee credited to the build',
      ],
      ctaLabel: 'Explore Discovery Workshop',
      ctaHref: '/discovery-workshop',
    },
  },
  {
    id: 'solutions',
    label: 'AI Solutions',
    subtitle: 'Ready to deploy AI automation for your business.',
    viewAllHref: '/solutions',
    columns: [
      {
        title: 'BUSINESS AUTOMATION',
        items: [
          { label: 'Business Process Automation', href: '/business-process-automation' },
          { label: 'Workflow Automation', href: '/workflow-automation' },
          { label: 'Intelligent Document Processing', href: '/intelligent-document-processing' },
          { label: 'AI Voice Agent', href: '/ai-voice-agent' },
          { label: 'Ecommerce Customer Service', href: '/ecommerce-customer-service-automation' },
        ],
      },
      {
        title: 'HEALTHCARE & REGULATED',
        items: [
          { label: 'AI Scribe Clinical Documentation', href: '/healthcare/ai-scribe-clinical-documentation' },
          { label: 'Prior Authorization Automation', href: '/healthcare/prior-authorization-automation' },
          { label: 'AI Regulatory Document Generation', href: '/ai-regulatory-document-generation' },
          { label: 'Healthcare AI Solutions', href: '/healthcare/healthcare-ai-solutions' },
        ],
      },
      {
        title: 'HR & OPERATIONS',
        items: [
          { label: 'AI Recruitment Automation', href: '/ai-recruitment-automation' },
          { label: 'AI Interview Automation', href: '/ai-interview-automation' },
          { label: 'Sales Automation', href: '/solutions/sales-automation' },
          { label: 'Customer Support Automation', href: '/solutions/customer-support-automation' },
          { label: 'Finance and Invoice Automation', href: '/solutions/finance-invoice-automation' },
        ],
      },
    ],
    promo: {
      title: 'Which process should you automate first?',
      description: 'Get an indicative estimate in two minutes.',
      bullets: [
        '$4,000 to $39,000 per automation',
        'Scoped to your use case',
        'Free review with an AI engineer',
      ],
      ctaLabel: 'Try the AI Cost Calculator',
      ctaHref: '/ai-cost-calculator',
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    subtitle: 'Domain expertise where compliance and scale matter.',
    viewAllHref: '/industries',
    columns: [
      {
        title: 'HEALTHCARE',
        items: [
          { label: 'Healthcare Software', href: '/healthcare/healthcare-software-development' },
          { label: 'Healthcare Apps', href: '/healthcare/healthcare-app-development' },
          { label: 'EMR and EHR Software', href: '/healthcare/emr-and-ehr-software-development' },
          { label: 'Telemedicine Apps', href: '/healthcare/telemedicine-app-development' },
          { label: 'Medical Device Software', href: '/healthcare/medical-device-software-development' },
        ],
      },
      {
        title: 'COMMERCE & OPERATIONS',
        items: [
          { label: 'Retail and Ecommerce', href: '/industries/retail-ecommerce-app-development' },
          { label: 'Logistics Software', href: '/industries/logistics-software-development' },
          { label: 'Manufacturing Software', href: '/industries/manufacturing-software-development' },
          { label: 'Construction Software', href: '/industries/construction-software-development' },
          { label: 'Real Estate Apps', href: '/industries/real-estate-app-development' },
        ],
      },
      {
        title: 'FINANCE & CONSUMER',
        items: [
          { label: 'Fintech Software', href: '/industries/fintech-software-development' },
          { label: 'Banking Software', href: '/industries/banking-software-development' },
          { label: 'Insurance Software', href: '/industries/insurance-software-development' },
          { label: 'eLearning Apps', href: '/industries/elearning-app-development' },
          { label: 'Fitness Apps', href: '/industries/fitness-app-development' },
        ],
      },
    ],
    promo: {
      title: 'Built for regulated industries',
      description: 'Engineering that passes compliance review from day one.',
      bullets: [
        'HIPAA and GDPR ready delivery',
        'IP protection in every contract',
        'Security documentation on request',
      ],
      ctaLabel: 'Security and Compliance',
      ctaHref: '/security-and-compliance',
    },
  },
  {
    id: 'company',
    label: 'Company',
    subtitle: 'Who we are and how we work.',
    viewAllHref: '/about',
    columns: [
      {
        title: 'ABOUT',
        items: [
          { label: 'About Us', href: '/about' },
          { label: 'Build Your MVP', href: '/build' },
          { label: 'How We Work', href: '/how-we-work' },
          { label: 'Fixed-Scope Development', href: '/how-we-work/fixed-scope-development' },
          { label: 'Discovery Workshop', href: '/discovery-workshop' },
          { label: 'Careers', href: '/company/careers' },
          { label: 'Contact Us', href: '/contact-us' },
        ],
      },
      {
        title: 'TRUST & COMPLIANCE',
        items: [
          { label: 'Security and Compliance', href: '/security-and-compliance' },
          { label: 'HIPAA Compliance', href: '/hipaa-compliance' },
          { label: 'GDPR Compliance', href: '/gdpr-compliance' },
          { label: 'IP Protection', href: '/ip-protection' },
          { label: 'Privacy & Terms', href: '/privacy-terms' },
        ],
      },
      {
        title: 'RESOURCES & PROOF',
        items: [
          { label: 'Case Studies', href: '/case-studies' },
          { label: 'Blogs', href: '/blogs' },
          { label: 'AI Platforms Hub', href: '/ai-platforms' },
          { label: 'Technologies Hub', href: '/technologies' },
          { label: 'AI Cost Calculator', href: '/ai-cost-calculator' },
          { label: 'Tools & Calculators', href: '/tools' },
          { label: 'FAQs', href: '/faqs' },
        ],
      },
    ],
    promo: {
      title: 'Need engineers, not a project?',
      description: 'Dedicated in-house developers from $23 per hour.',
      bullets: [
        'No minimum commitment',
        'Free replacement guarantee',
        'Overlap with US and UK hours',
      ],
      ctaLabel: 'Hire Developers',
      ctaHref: '/hire-developers',
    },
  },
];
