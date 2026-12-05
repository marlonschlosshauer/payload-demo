import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_page_blocks_page_landing_brand" AS ENUM('default', 'wine', 'nature', 'city', 'enjoy');
  CREATE TABLE "link_external" (
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "href" varchar NOT NULL,
    "in_new_tab" boolean,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "link_internal" (
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "page_id" integer NOT NULL,
    "in_new_tab" boolean,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "page_blocks_page_landing" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "brand" "enum_page_blocks_page_landing_brand",
    "block_name" varchar
  );

  CREATE TABLE "page" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar NOT NULL,
    "seo_title" varchar,
    "seo_description" varchar,
    "seo_index" boolean DEFAULT true,
    "seo_follow" boolean DEFAULT true,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "page_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "module_teaser_id" integer,
    "module_c_t_a_id" integer
  );

  CREATE TABLE "module_teaser" (
    "id" serial PRIMARY KEY NOT NULL,
    "headline" varchar NOT NULL,
    "description" jsonb NOT NULL,
    "media_id" integer NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "module_c_t_a" (
    "id" serial PRIMARY KEY NOT NULL,
    "headline" varchar NOT NULL,
    "description" jsonb NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "module_c_t_a_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "link_internal_id" integer,
    "link_external_id" integer
  );

  ALTER TABLE "media" ADD COLUMN "copyright" varchar;
  ALTER TABLE "media" ADD COLUMN "expiration" timestamp(3) with time zone;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "link_external_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "link_internal_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "page_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "module_teaser_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "module_c_t_a_id" integer;
  ALTER TABLE "link_internal" ADD CONSTRAINT "link_internal_page_id_page_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."page"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "page_blocks_page_landing" ADD CONSTRAINT "page_blocks_page_landing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_rels" ADD CONSTRAINT "page_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_rels" ADD CONSTRAINT "page_rels_module_teaser_fk" FOREIGN KEY ("module_teaser_id") REFERENCES "public"."module_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_rels" ADD CONSTRAINT "page_rels_module_c_t_a_fk" FOREIGN KEY ("module_c_t_a_id") REFERENCES "public"."module_c_t_a"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "module_teaser" ADD CONSTRAINT "module_teaser_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "module_c_t_a_rels" ADD CONSTRAINT "module_c_t_a_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."module_c_t_a"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "module_c_t_a_rels" ADD CONSTRAINT "module_c_t_a_rels_link_internal_fk" FOREIGN KEY ("link_internal_id") REFERENCES "public"."link_internal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "module_c_t_a_rels" ADD CONSTRAINT "module_c_t_a_rels_link_external_fk" FOREIGN KEY ("link_external_id") REFERENCES "public"."link_external"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "link_external_updated_at_idx" ON "link_external" USING btree ("updated_at");
  CREATE INDEX "link_external_created_at_idx" ON "link_external" USING btree ("created_at");
  CREATE INDEX "link_internal_page_idx" ON "link_internal" USING btree ("page_id");
  CREATE INDEX "link_internal_updated_at_idx" ON "link_internal" USING btree ("updated_at");
  CREATE INDEX "link_internal_created_at_idx" ON "link_internal" USING btree ("created_at");
  CREATE INDEX "page_blocks_page_landing_order_idx" ON "page_blocks_page_landing" USING btree ("_order");
  CREATE INDEX "page_blocks_page_landing_parent_id_idx" ON "page_blocks_page_landing" USING btree ("_parent_id");
  CREATE INDEX "page_blocks_page_landing_path_idx" ON "page_blocks_page_landing" USING btree ("_path");
  CREATE UNIQUE INDEX "page_slug_idx" ON "page" USING btree ("slug");
  CREATE INDEX "page_updated_at_idx" ON "page" USING btree ("updated_at");
  CREATE INDEX "page_created_at_idx" ON "page" USING btree ("created_at");
  CREATE INDEX "page_rels_order_idx" ON "page_rels" USING btree ("order");
  CREATE INDEX "page_rels_parent_idx" ON "page_rels" USING btree ("parent_id");
  CREATE INDEX "page_rels_path_idx" ON "page_rels" USING btree ("path");
  CREATE INDEX "page_rels_module_teaser_id_idx" ON "page_rels" USING btree ("module_teaser_id");
  CREATE INDEX "page_rels_module_c_t_a_id_idx" ON "page_rels" USING btree ("module_c_t_a_id");
  CREATE INDEX "module_teaser_media_idx" ON "module_teaser" USING btree ("media_id");
  CREATE INDEX "module_teaser_updated_at_idx" ON "module_teaser" USING btree ("updated_at");
  CREATE INDEX "module_teaser_created_at_idx" ON "module_teaser" USING btree ("created_at");
  CREATE INDEX "module_c_t_a_updated_at_idx" ON "module_c_t_a" USING btree ("updated_at");
  CREATE INDEX "module_c_t_a_created_at_idx" ON "module_c_t_a" USING btree ("created_at");
  CREATE INDEX "module_c_t_a_rels_order_idx" ON "module_c_t_a_rels" USING btree ("order");
  CREATE INDEX "module_c_t_a_rels_parent_idx" ON "module_c_t_a_rels" USING btree ("parent_id");
  CREATE INDEX "module_c_t_a_rels_path_idx" ON "module_c_t_a_rels" USING btree ("path");
  CREATE INDEX "module_c_t_a_rels_link_internal_id_idx" ON "module_c_t_a_rels" USING btree ("link_internal_id");
  CREATE INDEX "module_c_t_a_rels_link_external_id_idx" ON "module_c_t_a_rels" USING btree ("link_external_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_link_external_fk" FOREIGN KEY ("link_external_id") REFERENCES "public"."link_external"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_link_internal_fk" FOREIGN KEY ("link_internal_id") REFERENCES "public"."link_internal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_page_fk" FOREIGN KEY ("page_id") REFERENCES "public"."page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_module_teaser_fk" FOREIGN KEY ("module_teaser_id") REFERENCES "public"."module_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_module_c_t_a_fk" FOREIGN KEY ("module_c_t_a_id") REFERENCES "public"."module_c_t_a"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_link_external_id_idx" ON "payload_locked_documents_rels" USING btree ("link_external_id");
  CREATE INDEX "payload_locked_documents_rels_link_internal_id_idx" ON "payload_locked_documents_rels" USING btree ("link_internal_id");
  CREATE INDEX "payload_locked_documents_rels_page_id_idx" ON "payload_locked_documents_rels" USING btree ("page_id");
  CREATE INDEX "payload_locked_documents_rels_module_teaser_id_idx" ON "payload_locked_documents_rels" USING btree ("module_teaser_id");
  CREATE INDEX "payload_locked_documents_rels_module_c_t_a_id_idx" ON "payload_locked_documents_rels" USING btree ("module_c_t_a_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload_locked_documents_rels"
      DROP COLUMN "link_external_id",
      DROP COLUMN "link_internal_id",
      DROP COLUMN "page_id",
      DROP COLUMN "module_teaser_id",
      DROP COLUMN "module_c_t_a_id";
    DROP TABLE "module_c_t_a_rels";
    DROP TABLE "page_rels";
    DROP TABLE "page_blocks_page_landing";
    DROP TABLE "module_teaser";
    DROP TABLE "module_c_t_a";
    DROP TABLE "link_internal";
    DROP TABLE "link_external";
    DROP TABLE "page";
    ALTER TABLE "media" DROP COLUMN "copyright", DROP COLUMN "expiration";
    DROP TYPE "public"."enum_page_blocks_page_landing_brand";
  `)
}
