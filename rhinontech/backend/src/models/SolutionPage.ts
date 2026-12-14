import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

export type SolutionCategory =
  | "solutions"
  | "healthcare"
  | "ai-ml"
  | "ai-platforms"
  | "hire-developers"
  | "technologies"
  | "regional";
export type SolutionStatus = "draft" | "published";

export interface SolutionPageAttributes {
  id: string;
  slug: string;
  category: SolutionCategory;
  status: SolutionStatus;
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

type SolutionPageCreationAttributes = Optional<SolutionPageAttributes, "id" | "status" | "sections">;

export class SolutionPage
  extends Model<SolutionPageAttributes, SolutionPageCreationAttributes>
  implements SolutionPageAttributes
{
  declare id: string;
  declare slug: string;
  declare category: SolutionCategory;
  declare status: SolutionStatus;
  declare nav: string;
  declare menuGroup: string | null;
  declare showInMenu: boolean;
  declare seo: SolutionPageAttributes["seo"];
  declare hero: SolutionPageAttributes["hero"];
  declare sections: Record<string, unknown>;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

SolutionPage.init(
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
      type: DataTypes.ENUM("solutions", "healthcare", "ai-ml", "ai-platforms", "hire-developers", "technologies", "regional"),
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
    tableName: "solution_pages",
    indexes: [
      {
        unique: true,
        fields: ["category", "slug"],
      },
    ],
  }
);
