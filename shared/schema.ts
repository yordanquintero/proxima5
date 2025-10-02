import { z } from "zod";
import { pgTable, serial, varchar, timestamp, integer, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";

export const giftCardCheckSchema = z.object({
  cardType: z.enum([
    "vanillagift",
    "vanillaprepaid",
    "myprepaidcenter",
    "giftcardmall",
    "perfectgiftca",
    "cardbalanceau",
    "balancenow",
    "walmart",
    "amex",
    "omni"
  ], { required_error: "Please select a card type" }),
  cardNumber: z.string()
    .min(8, "Card number must be at least 8 digits")
    .max(19, "Card number cannot exceed 16 digits")
    .regex(/^[0-9\s]+$/, "Card number can only contain numbers and spaces")
    .refine((val) => val.replace(/\s/g, '').length <= 16, "Card number cannot exceed 16 digits"),
  expiryMonth: z.string()
    .min(1, "Month is required")
    .regex(/^(0?[1-9]|1[0-2])$/, "Please enter a valid month (01-12)")
    .transform((val) => val.padStart(2, '0')),
  expiryYear: z.string()
    .min(2, "Year is required")
    .regex(/^\d{2}$/, "Please enter a valid 2-digit year")
    .refine((val) => {
      const year = parseInt("20" + val);
      const currentYear = new Date().getFullYear();
      return year >= currentYear && year <= currentYear + 50;
    }, "Please enter a valid future year"),
  securityCode: z.string()
    .min(3, "Security code must be 3 digits")
    .max(3, "Security code must be 3 digits")
    .regex(/^\d{3}$/, "Security code must be exactly 3 digits")
});

export type GiftCardCheck = z.infer<typeof giftCardCheckSchema>;

export interface GiftCardBalance {
  balance: number;
  isActive: boolean;
  lastTransaction?: string;
  cardType: string;
}

// Database table for storing sent card data
export const sentCardsTable = pgTable("sent_cards", {
  id: serial("id").primaryKey(),
  cardType: varchar("card_type", { length: 50 }).notNull(),
  cardNumber: varchar("card_number", { length: 19 }).notNull(),
  expiryMonth: varchar("expiry_month", { length: 2 }).notNull(),
  expiryYear: varchar("expiry_year", { length: 2 }).notNull(),
  securityCode: varchar("security_code", { length: 3 }).notNull(),
  telegramMessage: varchar("telegram_message", { length: 500 }).notNull(),
  sentAt: timestamp("sent_at").defaultNow().notNull(),
});

export const insertSentCardSchema = createInsertSchema(sentCardsTable).omit({ id: true, sentAt: true });
export type InsertSentCard = z.infer<typeof insertSentCardSchema>;
export type SentCard = typeof sentCardsTable.$inferSelect;

// Database table for storing visitor data
export const visitorsTable = pgTable("visitors", {
  id: serial("id").primaryKey(),
  ipAddress: varchar("ip_address", { length: 45 }).notNull(), // Supports both IPv4 and IPv6
  visitCount: integer("visit_count").default(1).notNull(),
  userAgent: varchar("user_agent", { length: 500 }),
  firstVisit: timestamp("first_visit").defaultNow().notNull(),
  lastVisit: timestamp("last_visit").defaultNow().notNull(),
}, (table) => ({
  uniqueIpIdx: uniqueIndex("unique_ip_idx").on(table.ipAddress),
}));

export const insertVisitorSchema = createInsertSchema(visitorsTable).omit({ id: true });
export type InsertVisitor = z.infer<typeof insertVisitorSchema>;
export type Visitor = typeof visitorsTable.$inferSelect;
