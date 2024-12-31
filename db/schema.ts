import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").unique().notNull(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users);
export const selectUserSchema = createSelectSchema(users);
export type InsertUser = typeof users.$inferInsert;
export type SelectUser = typeof users.$inferSelect;

export const adminSettings = pgTable("admin_settings", {
  id: serial("id").primaryKey(),
  password: text("password").notNull(),
  security_question: text("security_question").notNull(),
  security_answer: text("security_answer").notNull(),
});

export const insertAdminSettingsSchema = createInsertSchema(adminSettings);
export const selectAdminSettingsSchema = createSelectSchema(adminSettings);
export type InsertAdminSettings = typeof adminSettings.$inferInsert;
export type SelectAdminSettings = typeof adminSettings.$inferSelect;