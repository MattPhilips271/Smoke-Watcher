import { pgTable, text, serial, timestamp, doublePrecision, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const smokingLogs = pgTable("smoking_logs", {
  id: serial("id").primaryKey(),
  cigaretteName: text("cigarette_name"),
  price: doublePrecision("price"),
  smokedAt: timestamp("smoked_at").defaultNow().notNull(),
});

export const insertSmokingLogSchema = createInsertSchema(smokingLogs).omit({ id: true });

export type SmokingLog = typeof smokingLogs.$inferSelect;
export type InsertSmokingLog = z.infer<typeof insertSmokingLogSchema>;
