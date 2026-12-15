import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAgencyAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  coordinates: string;
}

export interface IAgencySocialLinks {
  github: string;
  twitter: string;
  linkedin: string;
  discord: string;
}

export interface IAgencySettings extends Document {
  agencyName: string;
  email: string;
  phone: string;
  address: IAgencyAddress;
  siteTagline: string;
  socialLinks: IAgencySocialLinks;
  lighthouseTarget: number;
  slaResponseTimeHours: number;
  defaultCurrency: string;
  activeSprintSlots: number;
  createdAt: Date;
  updatedAt: Date;
}

const AddressSchema = new Schema(
  {
    street: { type: String, default: "Rajkot" },
    city: { type: String, default: "Rajkot" },
    state: { type: String, default: "Gujarat" },
    zip: { type: String, default: "360001" },
    country: { type: String, default: "India" },
    coordinates: { type: String, default: "22.3039° N, 70.8022° E" },
  },
  { _id: false }
);

const SocialLinksSchema = new Schema(
  {
    github: { type: String, default: "https://github.com/codeclovers" },
    twitter: { type: String, default: "https://twitter.com/codeclovers" },
    linkedin: { type: String, default: "https://linkedin.com/company/codeclovers" },
    discord: { type: String, default: "https://discord.gg/codeclovers" },
  },
  { _id: false }
);

const AgencySettingsSchema = new Schema<IAgencySettings>(
  {
    agencyName: { type: String, required: true, default: "CodeClovers Studio" },
    email: { type: String, required: true, default: "hr.codeclovers@gmail.com" },
    phone: { type: String, default: "+91 9662043633" },
    address: { type: AddressSchema, default: () => ({}) },
    siteTagline: {
      type: String,
      default:
        "High-Speed Web Engineering, Modern Design Systems & Zero-Bloat Next.js Architecture",
    },
    socialLinks: { type: SocialLinksSchema, default: () => ({}) },
    lighthouseTarget: { type: Number, default: 100 },
    slaResponseTimeHours: { type: Number, default: 4 },
    defaultCurrency: { type: String, default: "USD" },
    activeSprintSlots: { type: Number, default: 2 },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

export const AgencySettings: Model<IAgencySettings> =
  mongoose.models.AgencySettings ||
  mongoose.model<IAgencySettings>("AgencySettings", AgencySettingsSchema);

export default AgencySettings;
