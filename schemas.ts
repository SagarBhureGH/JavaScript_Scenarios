import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const carouselSlideSchema = z.object({
  id: z.number(),
  title: z.string(),
  subtitle: z.string(),
  image: z.string(),
  ctaText: z.string(),
  ctaLink: z.string(),
});

export const serviceSchema = z.object({
  id: z.number(),
  title: z.string(),
  subtitle: z.string(),
  description: z.string(),
  icon: z.string(),
  image: z.string(),
});

export const benefitSchema = z.object({
  id: z.number(),
  title: z.string(),
  icon: z.string(),
  description: z.string(),
});

export const contactInfoSchema = z.object({
  address: z.string(),
  phone: z.array(z.string()),
  email: z.string().email(),
});

export const siteContentSchema = z.object({
  slides: z.array(carouselSlideSchema),
  services: z.array(serviceSchema),
  benefits: z.array(benefitSchema),
  aboutText: z.string(),
  contactInfo: contactInfoSchema,
});

export type CarouselSlide = z.infer<typeof carouselSlideSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Benefit = z.infer<typeof benefitSchema>;
export type ContactInfo = z.infer<typeof contactInfoSchema>;
export type SiteContent = z.infer<typeof siteContentSchema>;
