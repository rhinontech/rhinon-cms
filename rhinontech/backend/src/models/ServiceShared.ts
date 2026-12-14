import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

export interface ServiceSettingsAttributes {
  id: string;
  founder: { name: string; role: string; photo?: string; linkedin?: string; bio?: string };
  trustBadges: string[];
  defaultHow: { title: string; text: string }[];
  defaultAfterLaunch: { watch: string[]; ship: string[] };
  offices: { city: string; address: string; phone: string; email: string }[];
  contact: { email: string; phone: string; whatsapp: string };
  /** Site-wide template blocks edited in admin: hero concepts, hero backgrounds, default engagement models. */
  blocks: Record<string, unknown>;
}

export class ServiceSettings extends Model<ServiceSettingsAttributes, Optional<ServiceSettingsAttributes, "id">> implements ServiceSettingsAttributes {
  declare id: string;
  declare founder: ServiceSettingsAttributes["founder"];
  declare trustBadges: string[];
  declare defaultHow: ServiceSettingsAttributes["defaultHow"];
  declare defaultAfterLaunch: ServiceSettingsAttributes["defaultAfterLaunch"];
  declare offices: ServiceSettingsAttributes["offices"];
  declare contact: ServiceSettingsAttributes["contact"];
  declare blocks: Record<string, unknown>;
}

ServiceSettings.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    founder: { type: DataTypes.JSONB, allowNull: false, defaultValue: { name: "Prabhat Patra", role: "Founder @ Rhinon Labs" } },
    trustBadges: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] },
    defaultHow: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] },
    defaultAfterLaunch: { type: DataTypes.JSONB, allowNull: false, defaultValue: { watch: [], ship: [] } },
    offices: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] },
    contact: { type: DataTypes.JSONB, allowNull: false, defaultValue: { email: "hello@rhinonlabs.com", phone: "+91 82492 91789", whatsapp: "918249291789" } },
    blocks: { type: DataTypes.JSONB, allowNull: false, defaultValue: {} },
  },
  { sequelize, tableName: "service_settings" }
);

export interface ServiceProjectAttributes {
  id: string;
  title: string;
  category: string;
  description?: string;
  image?: string;
  url?: string;
  live: boolean;
  stats: { value: string; label: string }[];
  tags: string[];
  services: string[]; // service slugs this project belongs to
}

export class ServiceProject extends Model<ServiceProjectAttributes, Optional<ServiceProjectAttributes, "id" | "live">> implements ServiceProjectAttributes {
  declare id: string;
  declare title: string;
  declare category: string;
  declare description?: string;
  declare image?: string;
  declare url?: string;
  declare live: boolean;
  declare stats: { value: string; label: string }[];
  declare tags: string[];
  declare services: string[];
}

ServiceProject.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    image: { type: DataTypes.STRING, allowNull: true },
    url: { type: DataTypes.STRING, allowNull: true },
    live: { type: DataTypes.BOOLEAN, defaultValue: true },
    stats: { type: DataTypes.JSONB, defaultValue: [] },
    tags: { type: DataTypes.JSONB, defaultValue: [] },
    services: { type: DataTypes.JSONB, defaultValue: [] },
  },
  { sequelize, tableName: "service_projects" }
);

export interface ServiceTestimonialAttributes {
  id: string;
  name: string;
  role: string;
  photo?: string;
  quote: string;
  referenceUrl?: string;
  projectUrl?: string;
  videoUrl?: string;
  company?: string;
  companyLogo?: string;
  linkedinUrl?: string;
  videoThumb?: string;
  rating?: number;
  services: string[]; // page slugs this testimonial belongs to; empty = every page
}

export class ServiceTestimonial extends Model<ServiceTestimonialAttributes, Optional<ServiceTestimonialAttributes, "id">> implements ServiceTestimonialAttributes {
  declare id: string;
  declare name: string;
  declare role: string;
  declare photo?: string;
  declare quote: string;
  declare referenceUrl?: string;
  declare projectUrl?: string;
  declare videoUrl?: string;
  declare company?: string;
  declare companyLogo?: string;
  declare linkedinUrl?: string;
  declare videoThumb?: string;
  declare rating?: number;
  declare services: string[];
}

ServiceTestimonial.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.STRING, allowNull: false },
    photo: { type: DataTypes.STRING, allowNull: true },
    quote: { type: DataTypes.TEXT, allowNull: false },
    referenceUrl: { type: DataTypes.STRING, allowNull: true },
    projectUrl: { type: DataTypes.STRING, allowNull: true },
    videoUrl: { type: DataTypes.STRING, allowNull: true },
    company: { type: DataTypes.STRING, allowNull: true },
    companyLogo: { type: DataTypes.TEXT, allowNull: true },
    linkedinUrl: { type: DataTypes.STRING, allowNull: true },
    videoThumb: { type: DataTypes.TEXT, allowNull: true },
    rating: { type: DataTypes.INTEGER, allowNull: true },
    services: { type: DataTypes.JSONB, defaultValue: [] },
  },
  { sequelize, tableName: "service_testimonials" }
);
