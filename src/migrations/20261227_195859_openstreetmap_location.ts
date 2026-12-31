import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_facts" ADD COLUMN "map_latitude" numeric;
  ALTER TABLE "site_facts" ADD COLUMN "map_longitude" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_facts" DROP COLUMN "map_latitude";
  ALTER TABLE "site_facts" DROP COLUMN "map_longitude";`)
}
