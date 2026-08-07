CREATE TABLE "campaigns" (
	"id" serial PRIMARY KEY,
	"title" text NOT NULL,
	"category" text DEFAULT 'General' NOT NULL,
	"creator_name" text NOT NULL,
	"image_url" text DEFAULT '/placeholder.png' NOT NULL,
	"short_description" text NOT NULL,
	"description" text NOT NULL,
	"goal_cents" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pledges" (
	"id" serial PRIMARY KEY,
	"campaign_id" integer NOT NULL,
	"backer_name" text NOT NULL,
	"amount_cents" integer NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "pledges" ADD CONSTRAINT "pledges_campaign_id_campaigns_id_fkey" FOREIGN KEY ("campaign_id") REFERENCES "campaigns"("id");
