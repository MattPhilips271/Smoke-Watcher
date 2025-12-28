import { smokingLogs, type InsertSmokingLog, type SmokingLog } from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  getLogs(): Promise<SmokingLog[]>;
  createLog(log: InsertSmokingLog): Promise<SmokingLog>;
  getStats(): Promise<{date: string, count: number, totalCost: number}[]>;
}

export class DatabaseStorage implements IStorage {
  async getLogs(): Promise<SmokingLog[]> {
    return await db.select().from(smokingLogs).orderBy(desc(smokingLogs.smokedAt));
  }

  async createLog(insertLog: InsertSmokingLog): Promise<SmokingLog> {
    const [log] = await db.insert(smokingLogs).values(insertLog).returning();
    return log;
  }

  async getStats(): Promise<{date: string, count: number, totalCost: number}[]> {
    // Using raw SQL for date grouping as it's often cleaner for time-series aggregation
    const result = await db.execute(sql`
      SELECT
        TO_CHAR(smoked_at, 'YYYY-MM-DD') as date,
        COUNT(*)::int as count,
        COALESCE(SUM(price), 0)::float as "totalCost"
      FROM smoking_logs
      GROUP BY date
      ORDER BY date ASC
    `);

    return result.rows.map(row => ({
      date: row.date as string,
      count: Number(row.count),
      totalCost: Number(row.totalCost)
    }));
  }
}

export const storage = new DatabaseStorage();
