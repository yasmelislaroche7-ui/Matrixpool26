import { pgTable, text, serial, numeric, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  address: text("address").notNull().unique(), // Wallet address
  balance: numeric("balance").notNull().default("1000"), // Mock token balance
  stakedAmount: numeric("staked_amount").notNull().default("0"),
  lastClaimed: timestamp("last_claimed").defaultNow(),
  rewards: numeric("rewards").notNull().default("0"),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  userId: serial("user_id").references(() => users.id),
  type: text("type").notNull(), // 'stake', 'unstake', 'claim'
  amount: numeric("amount").notNull(),
  hash: text("hash").notNull(), // Mock tx hash
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, lastClaimed: true });
export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true, timestamp: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

// API Schemas
export const stakeSchema = z.object({
  address: z.string(),
  amount: z.string()
});

export const claimSchema = z.object({
  address: z.string()
});

export const userStatsSchema = z.object({
  address: z.string()
});
