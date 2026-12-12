import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

export type ServiceCategory = "services" | "ai-ml";

export type ServicePageStatus = "draft" | "published";

export interface ServicePageAttributes {
  id: string;
  slug: string;
  category: ServiceCategory;
  status: ServicePageStatus;
  nav: string;
  /** Mega-menu column on the website, e.g. "AI Development". Null → "More". */
  menuGroup?: string | null;
  /** Featured in the website mega-menu (max ~6 per column). */
  showInMenu?: boolean;
  seo: { metaTitle: string; metaDesc: string; ogImage?: string };
  hero: {
    title: string;
    intro: string;
    ctaLabel: string;
    image?: string;
    ndaNote?: string;
    badges?: { value: string; label: string }[];
    pillars?: { title: string; text: string }[];
  };
  metrics?: { project: string; value: string; label: string; logo?: string }[];
  answers?: { title: string; text: string }[];
  overview?: { title: string; paragraphs: string[] };
  workflow?: { title: string; steps: { title: string; text: string }[]; banner?: { text: string; cta: string } };
  offerings?: { title: string; items: { title: string; text: string }[] };
  edge?: { title: string; items: { title: string; text: string }[] };
  pilot?: { title: string; columns: { heading: string; items: string[] }[]; cta: string };
  how?: { title: string; text: string }[];
  process?: { title: string; text: string; deliverable: string }[];
  tech?: { name: string; icon?: string }[];
  afterLaunch?: { watch: string[]; ship: string[] } | null;
  industries?: string[];
  matrix?: { title: string; columns: string[]; rows: string[][] };
  pricing?: { title: string; range?: string; intro?: string; factors: { title: string; text: string }[] };
  models?: { title: string; text: string; bestFor: string; featured?: boolean }[];
  faqs?: { q: string; a: string }[];
  relatedSlugs?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

type ServicePageCreationAttributes = Optional<ServicePageAttributes, "id" | "status">;

export class ServicePage extends Model<ServicePageAttributes, ServicePageCreationAttributes> implements ServicePageAttributes {
  declare id: string;
  declare slug: string;
  declare category: ServiceCategory;
  declare status: ServicePageStatus;
  declare nav: string;
  declare menuGroup: string | null;
  declare showInMenu: boolean;
  declare seo: ServicePageAttributes["seo"];
  declare hero: ServicePageAttributes["hero"];
  declare metrics: ServicePageAttributes["metrics"];
  declare answers: ServicePageAttributes["answers"];
  declare overview: ServicePageAttributes["overview"];
  declare workflow: ServicePageAttributes["workflow"];
  declare offerings: ServicePageAttributes["offerings"];
  declare edge: ServicePageAttributes["edge"];
  declare pilot: ServicePageAttributes["pilot"];
  declare how: ServicePageAttributes["how"];
  declare process: ServicePageAttributes["process"];
  declare tech: ServicePageAttributes["tech"];
  declare afterLaunch: ServicePageAttributes["afterLaunch"];
  declare industries: ServicePageAttributes["industries"];
  declare matrix: ServicePageAttributes["matrix"];
  declare pricing: ServicePageAttributes["pricing"];
  declare models: ServicePageAttributes["models"];
  declare faqs: ServicePageAttributes["faqs"];
  declare relatedSlugs: ServicePageAttributes["relatedSlugs"];
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

ServicePage.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM("services", "ai-ml"),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("draft", "published"),
      defaultValue: "draft",
      allowNull: false,
    },
    nav: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    menuGroup: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    showInMenu: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    seo: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: { metaTitle: "", metaDesc: "", ogImage: "" },
    },
    hero: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: { title: "", intro: "", ctaLabel: "" },
    },
    metrics: { type: DataTypes.JSONB, defaultValue: [] },
    answers: { type: DataTypes.JSONB, defaultValue: [] },
    overview: { type: DataTypes.JSONB, allowNull: true },
    workflow: { type: DataTypes.JSONB, allowNull: true },
    offerings: { type: DataTypes.JSONB, allowNull: true },
    edge: { type: DataTypes.JSONB, allowNull: true },
    pilot: { type: DataTypes.JSONB, allowNull: true },
    how: { type: DataTypes.JSONB, defaultValue: [] },
    process: { type: DataTypes.JSONB, defaultValue: [] },
    tech: { type: DataTypes.JSONB, defaultValue: [] },
    afterLaunch: { type: DataTypes.JSONB, allowNull: true },
    industries: { type: DataTypes.JSONB, defaultValue: [] },
    matrix: { type: DataTypes.JSONB, allowNull: true },
    pricing: { type: DataTypes.JSONB, allowNull: true },
    models: { type: DataTypes.JSONB, defaultValue: [] },
    faqs: { type: DataTypes.JSONB, defaultValue: [] },
    relatedSlugs: { type: DataTypes.JSONB, defaultValue: [] },
  },
  {
    sequelize,
    tableName: "service_pages",
    indexes: [
      {
        unique: true,
        fields: ["category", "slug"],
      },
    ],
  }
);
