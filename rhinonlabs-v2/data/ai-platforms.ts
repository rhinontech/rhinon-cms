export type PlatformIconKey =
  | "sparkles"
  | "bot"
  | "cpu"
  | "cloud"
  | "layers"
  | "shield"
  | "brain"
  | "database"
  | "workflow"
  | "activity"
  | "gitBranch"
  | "zap";

export interface PlatformItem {
  id: string;
  name: string;
  serviceTitle: string;
  summary: string;
  subItems: string[];
  href: string;
  icon: PlatformIconKey;
  badgeText: string;
}

export interface JobCategory {
  eyebrow: string;
  title: string;
  description: string;
  links: { label: string; href: string }[];
}

export const HERO_METRICS = [
  { value: "2–4 wks", label: "Fixed sprint delivery" },
  { value: "100%", label: "Code & IP ownership" },
  { value: "4", label: "Regions: US, UK, UAE, India" },
  { value: "NDA", label: "Signed before discovery" },
  { value: "12 h", label: "Senior architect reply" },
];

export const JOB_CATEGORIES: JobCategory[] = [
  {
    eyebrow: "Knowledge",
    title: "Answers from your own documents",
    description: "Cited search and RAG over files, wikis, and tickets with access rules preserved.",
    links: [
      { label: "AI Cost Calculator →", href: "/ai-cost-calculator" },
      { label: "Solutions →", href: "/solutions" },
    ],
  },
  {
    eyebrow: "Operations",
    title: "AI agents that act in your systems",
    description: "Agents that read, decide, and update CRM, ERP, or tickets with human approval gates.",
    links: [
      { label: "Services →", href: "/services" },
      { label: "How We Work →", href: "/how-we-work" },
    ],
  },
  {
    eyebrow: "Product",
    title: "GPT or Claude inside your product",
    description: "Assistants, summaries, and smart workflows inside web, mobile, and SaaS products.",
    links: [
      { label: "Explore Services →", href: "/services" },
      { label: "Case Studies →", href: "/case-studies" },
    ],
  },
  {
    eyebrow: "Cloud",
    title: "AI inside the cloud you already run",
    description: "Models and agents deployed inside your existing AWS, Azure, or GCP tenancy.",
    links: [
      { label: "Security & Compliance →", href: "/security-and-compliance" },
      { label: "Contact Us →", href: "/contact-us" },
    ],
  },
  {
    eyebrow: "Security",
    title: "Private models on your own servers",
    description: "Open-weight LLMs hosted in your network for strict data residency and cost control.",
    links: [
      { label: "IP Protection →", href: "/ip-protection" },
      { label: "GDPR Compliance →", href: "/gdpr-compliance" },
    ],
  },
  {
    eyebrow: "Data",
    title: "Data pipelines ready for AI",
    description: "Clean warehouses, ETL sync, and vector indexes so every answer stays current.",
    links: [
      { label: "Solutions →", href: "/solutions" },
      { label: "Schedule a Call →", href: "/schedule-call" },
    ],
  },
];

export const MODEL_CLOUD_PLATFORMS: PlatformItem[] = [
  {
    id: "openai",
    name: "OpenAI",
    serviceTitle: "OpenAI integration",
    summary: "GPT features, tool-calling agents, and structured outputs on OpenAI API or Azure.",
    subItems: ["Agents SDK", "OpenAI API", "Realtime Voice"],
    href: "/ai-platforms/openai-consulting-services",
    icon: "sparkles",
    badgeText: "OAI",
  },
  {
    id: "claude",
    name: "Anthropic Claude",
    serviceTitle: "Claude integration",
    summary: "Long-context assistants, document AI, and MCP-powered agent workflows.",
    subItems: ["Claude Agent SDK", "MCP servers", "Claude on AWS"],
    href: "/ai-platforms/anthropic-claude-integration-services",
    icon: "bot",
    badgeText: "CLA",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    serviceTitle: "Gemini integration",
    summary: "Multimodal Gemini apps and Vertex AI pipelines connected to BigQuery.",
    subItems: ["Vertex AI", "Google ADK", "BigQuery"],
    href: "/ai-platforms/google-gemini-integration-services",
    icon: "zap",
    badgeText: "GEM",
  },
  {
    id: "azure-openai",
    name: "Azure OpenAI",
    serviceTitle: "Azure AI integration",
    summary: "Enterprise copilots, RAG, and private agents inside your Microsoft tenant.",
    subItems: ["Azure AI Foundry", "Copilot Studio", "Microsoft Fabric"],
    href: "/ai-platforms/azure-openai-integration-services",
    icon: "cloud",
    badgeText: "AZR",
  },
  {
    id: "bedrock",
    name: "Amazon Bedrock",
    serviceTitle: "Bedrock development",
    summary: "Multi-model agents, knowledge bases, and guardrails inside your AWS account.",
    subItems: ["Knowledge Bases", "Guardrails", "SageMaker AI"],
    href: "/ai-platforms/amazon-bedrock-development-services",
    icon: "layers",
    badgeText: "AWS",
  },
  {
    id: "open-source-llms",
    name: "Open Source LLMs",
    serviceTitle: "Private LLM hosting",
    summary: "Fine-tuned open models hosted in your cloud or VPC with no per-token lock-in.",
    subItems: ["Meta Llama", "Mistral", "Qwen", "vLLM", "Ollama"],
    href: "/ai-platforms/open-source-llm-development-services",
    icon: "shield",
    badgeText: "OSS",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    serviceTitle: "DeepSeek integration",
    summary: "Reasoning and distilled DeepSeek models deployed on servers you fully control.",
    subItems: ["On-premise", "Private VPC", "Distilled models"],
    href: "/ai-platforms/deepseek-integration-services",
    icon: "brain",
    badgeText: "DS",
  },
  {
    id: "hugging-face",
    name: "Hugging Face",
    serviceTitle: "Fine-tuning & ML",
    summary: "Domain-specific fine-tuning and inference endpoints built for your data.",
    subItems: ["BERT", "Fine-tuning", "Inference Endpoints"],
    href: "/ai-platforms/hugging-face-development-services",
    icon: "cpu",
    badgeText: "HF",
  },
];

export const DATA_VECTOR_PLATFORMS: PlatformItem[] = [
  {
    id: "snowflake",
    name: "Snowflake",
    serviceTitle: "Snowflake & Cortex AI",
    summary: "Warehouse setup, pipelines, and Cortex AI search over your enterprise data.",
    subItems: ["Cortex AI", "Cortex Search", "Migration"],
    href: "/ai-platforms/snowflake-consulting-services",
    icon: "database",
    badgeText: "SF",
  },
  {
    id: "databricks",
    name: "Databricks",
    serviceTitle: "Databricks consulting",
    summary: "Lakehouse architecture, governance, and AI agents running on Databricks.",
    subItems: ["Unity Catalog", "Mosaic AI", "Pipelines"],
    href: "/ai-platforms/databricks-consulting-services",
    icon: "layers",
    badgeText: "DBX",
  },
  {
    id: "supabase",
    name: "Supabase",
    serviceTitle: "Supabase development",
    summary: "Postgres backends for MVPs and AI apps with pgvector, Auth, and Edge Functions.",
    subItems: ["Supabase Vector", "Auth", "Edge Functions"],
    href: "/ai-platforms/supabase-development-services",
    icon: "zap",
    badgeText: "SUP",
  },
  {
    id: "vector-databases",
    name: "Vector Databases",
    serviceTitle: "RAG & vector search",
    summary: "Production vector stores selected on your data volume and tuned for recall.",
    subItems: ["pgvector", "Pinecone", "Qdrant", "MongoDB Atlas"],
    href: "/ai-platforms/vector-database-services",
    icon: "database",
    badgeText: "VEC",
  },
  {
    id: "data-integration",
    name: "Data Integration",
    serviceTitle: "ETL & CDC pipelines",
    summary: "Automated pipelines keeping warehouses, CRMs, and AI indexes continuously fresh.",
    subItems: ["Fivetran & dbt", "Airbyte", "Debezium CDC"],
    href: "/ai-platforms/data-integration-services",
    icon: "gitBranch",
    badgeText: "ETL",
  },
];

export const AUTOMATION_OPS_PLATFORMS: PlatformItem[] = [
  {
    id: "workflow-automation",
    name: "Workflow Automation",
    serviceTitle: "n8n, Make & Zapier",
    summary: "End-to-end automation workflows, visual agent builders, and API orchestration.",
    subItems: ["n8n", "Make.com", "Zapier", "Power Automate", "Flowise", "Dify"],
    href: "/ai-platforms/workflow-automation-platform",
    icon: "workflow",
    badgeText: "n8n",
  },
  {
    id: "llmops",
    name: "LLMOps & Evals",
    serviceTitle: "Monitoring & cost control",
    summary: "Tracing, evaluation suites, latency monitoring, and token cost guardrails.",
    subItems: ["LangSmith", "Langfuse", "Phoenix", "MLflow", "AI Gateway"],
    href: "/ai-platforms/llmops-services",
    icon: "activity",
    badgeText: "OPS",
  },
];
