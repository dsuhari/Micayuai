import { pgTable, text, serial, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const registeredUsers = pgTable("registered_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  company: text("company"),
  registeredAt: timestamp("registered_at").defaultNow().notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  source: text("source"), // 'course-enrollment', 'contact-form', etc.
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  service: text("service"),
  message: text("message").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  company: text("company"),
  paymentId: text("payment_id"),
  enrolledAt: timestamp("enrolled_at").defaultNow().notNull(),
  hasAccess: boolean("has_access").default(false).notNull(),
});

// Neue Tabelle für Käufe
export const purchases = pgTable("purchases", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id").notNull().references(() => customers.id),
  videoId: integer("video_id").notNull().references(() => videos.id),
  purchasePrice: text("purchase_price").notNull(), // Preis zum Zeitpunkt des Kaufs
  purchasedAt: timestamp("purchased_at").defaultNow().notNull(),
  paymentId: text("payment_id"), // PayPal Transaktion ID
});

export const modules = pgTable("modules", {
  id: serial("id").primaryKey(),
  moduleNumber: text("module_number").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  difficultyLevel: integer("difficulty_level").default(1), // Schwierigkeitsgrad 1-5
  orderIndex: integer("order_index").default(0), // Reihenfolge der Module
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  filename: text("filename").notNull(),
  fileSize: text("file_size"),
  duration: text("duration"),
  moduleNumber: text("module_number"),
  price: text("price"), // Preis für das Video
  difficultyLevel: integer("difficulty_level").default(1), // Schwierigkeitsgrad 1-5
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
  isActive: boolean("is_active").default(true).notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  contactSubmissions: many(contactSubmissions),
}));

export const registeredUsersRelations = relations(registeredUsers, ({ many }) => ({
  contactSubmissions: many(contactSubmissions),
}));

export const contactSubmissionsRelations = relations(contactSubmissions, ({ one }) => ({
  user: one(users, {
    fields: [contactSubmissions.email],
    references: [users.username],
  }),
}));

export const customersRelations = relations(customers, ({ many }) => ({
  purchases: many(purchases),
}));

export const modulesRelations = relations(modules, ({ many }) => ({
  videos: many(videos),
}));

export const videosRelations = relations(videos, ({ many, one }) => ({
  purchases: many(purchases),
  module: one(modules, {
    fields: [videos.moduleNumber],
    references: [modules.moduleNumber],
  }),
}));

export const purchasesRelations = relations(purchases, ({ one }) => ({
  customer: one(customers, {
    fields: [purchases.customerId],
    references: [customers.id],
  }),
  video: one(videos, {
    fields: [purchases.videoId],
    references: [videos.id],
  }),
}));

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).pick({
  name: true,
  email: true,
  company: true,
  service: true,
  message: true,
});

export const insertCustomerSchema = createInsertSchema(customers).omit({
  id: true,
  enrolledAt: true,
});

export const insertModuleSchema = createInsertSchema(modules).pick({
  moduleNumber: true,
  title: true,
  description: true,
  difficultyLevel: true,
  orderIndex: true,
  isActive: true,
});

export const insertVideoSchema = createInsertSchema(videos).pick({
  title: true,
  description: true,
  filename: true,
  fileSize: true,
  duration: true,
  moduleNumber: true,
  price: true,
  difficultyLevel: true,
});

export const insertPurchaseSchema = createInsertSchema(purchases).pick({
  customerId: true,
  videoId: true,
  purchasePrice: true,
  paymentId: true,
});

export const insertRegisteredUserSchema = createInsertSchema(registeredUsers).pick({
  email: true,
  firstName: true,
  lastName: true,
  company: true,
  source: true,
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const adminLoginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
export type Customer = typeof customers.$inferSelect;
export type InsertModule = z.infer<typeof insertModuleSchema>;
export type Module = typeof modules.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;
export type InsertRegisteredUser = z.infer<typeof insertRegisteredUserSchema>;
export type RegisteredUser = typeof registeredUsers.$inferSelect;
export type InsertPurchase = z.infer<typeof insertPurchaseSchema>;
export type Purchase = typeof purchases.$inferSelect;
export type LoginCredentials = z.infer<typeof loginSchema>;
export type AdminLoginCredentials = z.infer<typeof adminLoginSchema>;
