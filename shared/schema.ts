import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const offers = pgTable("offers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  company: text("company").notNull(),
  category: text("category").notNull(), // software, education, entertainment, fitness, retail, food
  offerType: text("offer_type").notNull(), // free, discount, trial
  discountAmount: text("discount_amount"), // e.g., "50% OFF", "FREE", "$19.99/month"
  description: text("description").notNull(),
  fullDescription: text("full_description"),
  eligibleRoles: text("eligible_roles").array().notNull(), // student, teacher, healthcare, fitness
  requirements: text("requirements").array().notNull(),
  redemptionSteps: text("redemption_steps").array().notNull(),
  benefits: text("benefits").array().notNull(),
  expirationDate: text("expiration_date"),
  isActive: boolean("is_active").default(true),
  companyLogo: text("company_logo"), // URL or identifier
  redemptionUrl: text("redemption_url"),
  verificationRequired: boolean("verification_required").default(true),
  isSchoolSpecific: boolean("is_school_specific").default(false), // true if offer is for specific schools
  eligibleSchools: text("eligible_schools").array(), // array of school names that can access this offer
  createdAt: timestamp("created_at").defaultNow(),
});

export const categories = pgTable("categories", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  offerCount: integer("offer_count").default(0),
});

export const userRoles = pgTable("user_roles", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon"), // icon identifier
  colorClass: text("color_class"), // CSS class for styling
});

export const userProfiles = pgTable("user_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  roles: text("roles").array().notNull(), // student, teacher, healthcare, fitness, military, senior, disabled, athlete
  specificRole: text("specific_role"), // doctor, nurse, personal trainer, yoga instructor, etc.
  schoolName: text("school_name"), // school name for students/teachers
  customDescription: text("custom_description"), // user's custom role description
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertOfferSchema = createInsertSchema(offers).omit({
  id: true,
  createdAt: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

export const insertUserRoleSchema = createInsertSchema(userRoles).omit({
  id: true,
});

export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({
  id: true,
  createdAt: true,
});

export type InsertOffer = z.infer<typeof insertOfferSchema>;
export type Offer = typeof offers.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;
export type InsertUserRole = z.infer<typeof insertUserRoleSchema>;
export type UserRole = typeof userRoles.$inferSelect;
export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;
export type UserProfile = typeof userProfiles.$inferSelect;
