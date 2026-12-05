import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "users" ADD COLUMN "internal_name" varchar;
    ALTER TABLE "media" ADD COLUMN "internal_name" varchar;
    ALTER TABLE "link_external" ADD COLUMN "internal_name" varchar;
    ALTER TABLE "link_internal" ADD COLUMN "internal_name" varchar;
    ALTER TABLE "page" ADD COLUMN "internal_name" varchar;
    ALTER TABLE "module_teaser" ADD COLUMN "internal_name" varchar;
    ALTER TABLE "module_c_t_a" ADD COLUMN "internal_name" varchar;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "users" DROP COLUMN "internal_name";
    ALTER TABLE "media" DROP COLUMN "internal_name";
    ALTER TABLE "link_external" DROP COLUMN "internal_name";
    ALTER TABLE "link_internal" DROP COLUMN "internal_name";
    ALTER TABLE "page" DROP COLUMN "internal_name";
    ALTER TABLE "module_teaser" DROP COLUMN "internal_name";
    ALTER TABLE "module_c_t_a" DROP COLUMN "internal_name";
  `)
}
