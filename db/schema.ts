import { pgTable, serial, text, integer, timestamp, boolean } from "drizzle-orm/pg-core";

export const campaigns = pgTable("campaigns", {
  id: serial().primaryKey(),
  title: text().notNull(),
  category: text().notNull().default("General"),
  creatorName: text("creator_name").notNull(),
  imageUrl: text("image_url").notNull().default("/placeholder.png"),
  shortDescription: text("short_description").notNull(),
  description: text().notNull(),
  goalCents: integer("goal_cents").notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }),
  featured: boolean().notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const pledges = pgTable("pledges", {
  id: serial().primaryKey(),
  campaignId: integer("campaign_id")
    .notNull()
    .references(() => campaigns.id),
  backerName: text("backer_name").notNull(),
  amountCents: integer("amount_cents").notNull(),
  message: text().notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
