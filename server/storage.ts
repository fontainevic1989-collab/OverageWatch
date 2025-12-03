import { db } from "./db";
import { overageRecords, type InsertOverageRecord, type OverageRecord } from "@shared/schema";
import { eq, desc, asc } from "drizzle-orm";

export interface IStorage {
  getAllOverageRecords(sortOrder?: "asc" | "desc"): Promise<OverageRecord[]>;
  getOverageRecordById(id: string): Promise<OverageRecord | undefined>;
  createOverageRecord(record: InsertOverageRecord): Promise<OverageRecord>;
  updateOverageRecord(id: string, record: Partial<InsertOverageRecord>): Promise<OverageRecord | undefined>;
  deleteOverageRecord(id: string): Promise<void>;
  getOverageRecordsByCounty(county: string): Promise<OverageRecord[]>;
}

export class DatabaseStorage implements IStorage {
  async getAllOverageRecords(sortOrder: "asc" | "desc" = "desc"): Promise<OverageRecord[]> {
    const orderBy = sortOrder === "desc" 
      ? desc(overageRecords.estimatedOverage)
      : asc(overageRecords.estimatedOverage);
    
    return await db.select().from(overageRecords).orderBy(orderBy);
  }

  async getOverageRecordById(id: string): Promise<OverageRecord | undefined> {
    const results = await db.select().from(overageRecords).where(eq(overageRecords.id, id));
    return results[0];
  }

  async createOverageRecord(record: InsertOverageRecord): Promise<OverageRecord> {
    const results = await db.insert(overageRecords).values(record).returning();
    return results[0];
  }

  async updateOverageRecord(id: string, record: Partial<InsertOverageRecord>): Promise<OverageRecord | undefined> {
    const results = await db.update(overageRecords)
      .set(record)
      .where(eq(overageRecords.id, id))
      .returning();
    return results[0];
  }

  async deleteOverageRecord(id: string): Promise<void> {
    await db.delete(overageRecords).where(eq(overageRecords.id, id));
  }

  async getOverageRecordsByCounty(county: string): Promise<OverageRecord[]> {
    return await db.select().from(overageRecords).where(eq(overageRecords.county, county));
  }
}

export const storage = new DatabaseStorage();
