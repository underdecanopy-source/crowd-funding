import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
  boolean,
  jsonb,
  varchar,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  imageUrl: text("image_url").notNull().default("/placeholder.png"),
  role: text("role").notNull().default("creator"), // 'creator' | 'admin'
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const campaigns = pgTable("campaigns", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull().default("General"),
  creatorName: text("creator_name").notNull(),
  creatorId: integer("creator_id").references(() => users.id),
  imageUrl: text("image_url").notNull().default("/placeholder.png"),
  shortDescription: text("short_description").notNull(),
  description: text("description").notNull(),
  goalCents: integer("goal_cents").notNull(),
  currency: text("currency").notNull().default("USD"),
  location: text("location"),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  videoUrl: text("video_url"),
  status: text("status").notNull().default("draft"), // 'draft' | 'published' | 'active' | 'completed' | 'expired'
  endsAt: timestamp("ends_at", { withTimezone: true }),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const pledges = pgTable("pledges", {
  id: serial("id").primaryKey(),
  campaignId: integer("campaign_id")
    .notNull()
    .references(() => campaigns.id),
  backerName: text("backer_name").notNull(),
  backerId: integer("backer_id").references(() => users.id),
  amountCents: integer("amount_cents").notNull(),
  message: text("message").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const campaignFunds = pgTable("campaign_funds", {
  id: serial("id").primaryKey(),
  campaignId: integer("campaign_id")
    .notNull()
    .references(() => campaigns.id),
  purpose: text("purpose").notNull(),
  amountCents: integer("amount_cents").notNull(),
});

export const updates = pgTable("updates", {
  id: serial("id").primaryKey(),
  campaignId: integer("campaign_id")
    .notNull()
    .references(() => campaigns.id),
  title: text("title").notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const savedCampaigns = pgTable("saved_campaigns", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  campaignId: integer("campaign_id")
    .notNull()
    .references(() => campaigns.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  type: text("type").notNull(),
  message: text("message").notNull(),
  read: boolean("read").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
