export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavColumn {
  title: string;
  /** Column heading links here (category landing page or hub). */
  href?: string;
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
  id: 'services' | 'solutions' | 'industries' | 'ai-platforms' | 'company';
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
          { label: 'AI Agents', href: '/ai-agents' },
          { label: 'AI Integration Services', href: '/ai-integration' },
          { label: 'Generative AI Development', href: '/generative-ai-development' },
          { label: 'AI Chatbot Development', href: '/ai-chatbot-development' },
          { label: 'AI Consulting Services', href: '/ai-consulting-services' },
          { label: 'Machine Learning Development', href: '/machine-learning-development' },
          { label: 'Computer Vision Software', href: '/computer-vision-software-development' },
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
          { label: 'Internal Tools Development', href: '/internal-tools-development' },
          { label: 'Internal Dashboards', href: '/internal-dashboards' },
          { label: 'Client Portal Development', href: '/client-portal-development' },
          { label: 'Admin Panel Development', href: '/admin-panel-development' },
          { label: 'Cloud Application Development', href: '/cloud-application-development' },
          { label: 'DevOps Consulting Services', href: '/devops-consulting-services' },
          { label: 'QA Services', href: '/qa-services' },
          { label: 'API and Systems Integration', href: '/api-integration' },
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
          { label: 'Operations Automation', href: '/operations-automation' },
          { label: 'Document Intelligence', href: '/document-intelligence' },
          { label: 'Intelligent Document Processing', href: '/intelligent-document-processing' },
          { label: 'AI Voice Agent', href: '/ai-voice-agent' },
          { label: 'AI Knowledge Assistant', href: '/ai-knowledge-assistant' },
        ],
      },
      {
        title: 'PRODUCT TYPES',
        items: [],
      },
      {
        title: 'HEALTHCARE & REGULATED',
        items: [
          { label: 'AI Scribe Clinical Documentation', href: '/ai-scribe-clinical-documentation' },
          { label: 'Prior Authorization Automation', href: '/prior-authorization-automation' },
          { label: 'AI Regulatory Document Generation', href: '/ai-regulatory-document-generation' },
          { label: 'Healthcare AI Solutions', href: '/healthcare-ai-solutions' },
        ],
      },
      {
        title: 'HR & OPERATIONS',
        items: [
          { label: 'AI Recruitment Automation', href: '/ai-recruitment-automation' },
          { label: 'AI Interview Automation', href: '/ai-interview-automation' },
          { label: 'Sales Automation', href: '/sales-automation' },
          { label: 'Customer Support Automation', href: '/customer-support-automation' },
          { label: 'Finance and Invoice Automation', href: '/finance-invoice-automation' },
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
          { label: 'Healthcare Software', href: '/healthcare-software-development' },
          { label: 'Healthcare Apps', href: '/healthcare-app-development' },
          { label: 'EMR and EHR Software', href: '/emr-and-ehr-software-development' },
          { label: 'Telemedicine Apps', href: '/telemedicine-app-development' },
          { label: 'Medical Device Software', href: '/medical-device-software-development' },
        ],
      },
      {
        title: 'COMMERCE & OPERATIONS',
        items: [
          { label: 'Retail and Ecommerce', href: '/retail-ecommerce-app-development' },
          { label: 'Logistics Software', href: '/logistics-software-development' },
          { label: 'Manufacturing Software', href: '/manufacturing-software-development' },
          { label: 'Construction Software', href: '/construction-software-development' },
          { label: 'Real Estate Apps', href: '/real-estate-app-development' },
        ],
      },
      {
        title: 'FINANCE & CONSUMER',
        items: [
          { label: 'Fintech Software', href: '/fintech-software-development' },
          { label: 'Banking Software', href: '/banking-software-development' },
          { label: 'Insurance Software', href: '/insurance-software-development' },
          { label: 'eLearning Apps', href: '/elearning-app-development' },
          { label: 'Fitness Apps', href: '/fitness-app-development' },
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
    id: 'ai-platforms',
    label: 'AI Platforms',
    subtitle: 'Choose the right models, frameworks and infrastructure for your product.',
    viewAllHref: '/ai-platforms',
    columns: [
      {
        title: 'MODELS & PROVIDERS',
        items: [
          { label: 'OpenAI Consulting', href: '/ai-platforms/openai-consulting-services' },
          { label: 'Anthropic Claude Integration', href: '/ai-platforms/anthropic-claude-integration-services' },
          { label: 'Google Gemini Integration', href: '/ai-platforms/google-gemini-integration-services' },
          { label: 'Azure OpenAI Integration', href: '/ai-platforms/azure-openai-integration-services' },
          { label: 'Amazon Bedrock Development', href: '/ai-platforms/amazon-bedrock-development-services' },
          { label: 'DeepSeek Integration', href: '/ai-platforms/deepseek-integration-services' },
        ],
      },
      {
        title: 'FRAMEWORKS & AGENTS',
        items: [
          { label: 'LangChain Development', href: '/ai-platforms/langchain-development-services' },
          { label: 'LangGraph Development', href: '/ai-platforms/langgraph-development-services' },
          { label: 'CrewAI Development', href: '/ai-platforms/crewai-development-services' },
          { label: 'LlamaIndex Development', href: '/ai-platforms/llamaindex-development-services' },
          { label: 'MCP Server Development', href: '/ai-platforms/mcp-server-development-services' },
          { label: 'Hugging Face Development', href: '/ai-platforms/hugging-face-development-services' },
          { label: 'Open-Source LLM Development', href: '/ai-platforms/open-source-llm-development-services' },
        ],
      },
      {
        title: 'DATA & OPERATIONS',
        items: [
          { label: 'Vector Database Services', href: '/ai-platforms/vector-database-services' },
          { label: 'LLMOps Services', href: '/ai-platforms/llmops-services' },
          { label: 'Data Integration Services', href: '/ai-platforms/data-integration-services' },
          { label: 'Databricks Consulting', href: '/ai-platforms/databricks-consulting-services' },
          { label: 'Snowflake Consulting', href: '/ai-platforms/snowflake-consulting-services' },
          { label: 'Supabase Development', href: '/ai-platforms/supabase-development-services' },
          { label: 'Workflow Automation Platform', href: '/ai-platforms/workflow-automation-platform' },
        ],
      },
    ],
    promo: {
      title: 'Build on the right AI stack',
      description: 'Get help choosing models, frameworks and data tools that fit your product.',
      bullets: ['Architecture matched to your use case', 'Production-ready integrations', 'A clear path from prototype to launch'],
      ctaLabel: 'Explore AI Platforms',
      ctaHref: '/ai-platforms',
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
          { label: 'Discovery Workshop', href: '/services/discovery-workshop' },
          { label: 'Team', href: '/company/team' },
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
          { label: 'Hire Developers', href: '/hire-developers' },
          { label: 'Resources', href: '/resources' },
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
