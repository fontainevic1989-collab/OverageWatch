import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, date, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const overageRecords = pgTable("overage_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  county: text("county").notNull(),
  caseNumber: text("case_number").notNull().unique(),
  originalOwner: text("original_owner").notNull(),
  propertyAddress: text("property_address").notNull(),
  saleDate: date("sale_date").notNull(),
  saleAmount: decimal("sale_amount", { precision: 12, scale: 2 }).notNull(),
  openingBid: decimal("opening_bid", { precision: 12, scale: 2 }).notNull(),
  estimatedOverage: decimal("estimated_overage", { precision: 12, scale: 2 }).notNull(),
  status: text("status").notNull().default("New"),
  probability: text("probability").notNull().default("Medium"),
});

export const insertOverageRecordSchema = createInsertSchema(overageRecords).omit({
  id: true,
});

export type InsertOverageRecord = z.infer<typeof insertOverageRecordSchema>;
export type OverageRecord = typeof overageRecords.$inferSelect;
