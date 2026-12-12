import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

export type IndustryStatus = "draft" | "published";

export interface IndustryPageAttributes {
  id: string;
  slug: string;
  status: IndustryStatus;
  nav: string;
  /** Mega-menu column on the website, e.g. "AI Development". Null → "More". */
  menuGroup?: string | null;
  /** Featured in the website mega-menu (max ~6 per column). */
  showInMenu?: boolean;
  seo: { metaTitle?: string; metaDesc?: string; ogImage?: string };
  hero: {
    title?: string;
    intro?: string;
    ctaLabel?: string;
    auditNote?: string;
    image?: string;
    badges?: { value: string; label: string }[];
    pillars?: { title: string; text: string }[];
  };
  sections: Record<string, unknown>;
  createdAt?: Date;
  updatedAt?: Date;
}

type IndustryPageCreationAttributes = Optional<IndustryPageAttributes, "id" | "status" | "sections">;

export class IndustryPage
  extends Model<IndustryPageAttributes, IndustryPageCreationAttributes>
  implements IndustryPageAttributes
{
  declare id: string;
  declare slug: string;
  declare status: IndustryStatus;
  declare nav: string;
  declare menuGroup: string | null;
  declare showInMenu: boolean;
  declare seo: IndustryPageAttributes["seo"];
  declare hero: IndustryPageAttributes["hero"];
  declare sections: Record<string, unknown>;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

IndustryPage.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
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
      defaultValue: {},
    },
    hero: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
    },
    sections: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
    },
  },
  {
    sequelize,
    tableName: "industry_pages",
  }
);
