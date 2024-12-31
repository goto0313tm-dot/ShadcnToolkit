import { pgTable, text, serial, numeric } from "drizzle-orm/pg-core";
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

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  estimate_response: numeric("estimate_response").notNull(),
  communication: numeric("communication").notNull(),
  smooth: numeric("smooth").notNull(),
  price: numeric("price").notNull(),
  quality: numeric("quality").notNull(),
  packaging: numeric("packaging").notNull(),
  repeat: numeric("repeat").notNull(),
  overall: numeric("overall").notNull(),
  comment: text("comment"),
});

export const insertReviewSchema = createInsertSchema(reviews);
export const selectReviewSchema = createSelectSchema(reviews);
export type InsertReview = typeof reviews.$inferInsert;
export type SelectReview = typeof reviews.$inferSelect;