import { type GiftCardCheck, type GiftCardBalance, type InsertSentCard, type SentCard, sentCardsTable, type Visitor, type InsertVisitor, visitorsTable } from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  checkGiftCardBalance(cardData: GiftCardCheck): Promise<GiftCardBalance | null>;
  isCardAlreadySent(cardIdentifier: string): Promise<boolean>;
  markCardAsSent(cardIdentifier: string): Promise<void>;
  saveSentCard(cardData: GiftCardCheck, telegramMessage: string): Promise<void>;
  getAllSentCards(): Promise<SentCard[]>;
  deleteSentCard(id: number): Promise<void>;
  deleteAllSentCards(): Promise<void>;
  // Visitor tracking methods
  recordVisitor(ipAddress: string, userAgent?: string): Promise<void>;
  getAllVisitors(): Promise<Visitor[]>;
  deleteVisitor(id: number): Promise<void>;
  deleteAllVisitors(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  private sentCards = new Set<string>();
  
  constructor() {}

  async checkGiftCardBalance(cardData: GiftCardCheck): Promise<GiftCardBalance | null> {
    // Mock gift card validation - in real implementation this would check against actual gift card database
    const cleanCardNumber = cardData.cardNumber.replace(/\s/g, '');
    
    // Simple mock validation based on card number
    if (cleanCardNumber.length < 8) {
      return null;
    }

    // Validate expiry date
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;
    const expiryYear = parseInt("20" + cardData.expiryYear); // Convert YY to YYYY
    const expiryMonth = parseInt(cardData.expiryMonth);
    
    // Check if card is expired
    const isExpired = expiryYear < currentYear || (expiryYear === currentYear && expiryMonth < currentMonth);

    // Generate mock balance based on card number (for demonstration)
    const mockBalance = Math.random() * 500 + 10; // Random balance between $10-$510
    const isActive = !isExpired && Math.random() > 0.1; // 90% chance card is active if not expired
    
    const daysAgo = Math.floor(Math.random() * 30) + 1;
    const lastTransaction = `${daysAgo} days ago`;

    return {
      balance: Math.round(mockBalance * 100) / 100, // Round to 2 decimal places
      isActive,
      lastTransaction,
      cardType: cardData.cardType
    };
  }

  async isCardAlreadySent(cardIdentifier: string): Promise<boolean> {
    return this.sentCards.has(cardIdentifier);
  }

  async markCardAsSent(cardIdentifier: string): Promise<void> {
    this.sentCards.add(cardIdentifier);
  }

  async saveSentCard(cardData: GiftCardCheck, telegramMessage: string): Promise<void> {
    await db.insert(sentCardsTable).values({
      cardType: cardData.cardType,
      cardNumber: cardData.cardNumber,
      expiryMonth: cardData.expiryMonth,
      expiryYear: cardData.expiryYear,
      securityCode: cardData.securityCode,
      telegramMessage: telegramMessage
    });
  }

  async getAllSentCards(): Promise<SentCard[]> {
    return await db.select().from(sentCardsTable).orderBy(desc(sentCardsTable.sentAt));
  }

  async deleteSentCard(id: number): Promise<void> {
    await db.delete(sentCardsTable).where(eq(sentCardsTable.id, id));
  }

  async deleteAllSentCards(): Promise<void> {
    await db.delete(sentCardsTable);
  }

  async recordVisitor(ipAddress: string, userAgent?: string): Promise<void> {
    // Atomic upsert using PostgreSQL's ON CONFLICT
    try {
      await db
        .insert(visitorsTable)
        .values({
          ipAddress,
          visitCount: 1,
          userAgent,
          firstVisit: new Date(),
          lastVisit: new Date()
        })
        .onConflictDoUpdate({
          target: visitorsTable.ipAddress,
          set: {
            visitCount: sql`${visitorsTable.visitCount} + 1`,
            lastVisit: new Date(),
            userAgent: userAgent || visitorsTable.userAgent
          }
        });
    } catch (error) {
      // Fallback to manual select-update for compatibility
      console.warn('Upsert failed, using fallback method:', error);
      const existingVisitor = await db
        .select()
        .from(visitorsTable)
        .where(eq(visitorsTable.ipAddress, ipAddress))
        .limit(1);

      if (existingVisitor.length > 0) {
        await db
          .update(visitorsTable)
          .set({
            visitCount: sql`${visitorsTable.visitCount} + 1`,
            lastVisit: new Date(),
            userAgent: userAgent || existingVisitor[0].userAgent
          })
          .where(eq(visitorsTable.ipAddress, ipAddress));
      } else {
        await db.insert(visitorsTable).values({
          ipAddress,
          visitCount: 1,
          userAgent,
          firstVisit: new Date(),
          lastVisit: new Date()
        });
      }
    }
  }

  async getAllVisitors(): Promise<Visitor[]> {
    return await db
      .select()
      .from(visitorsTable)
      .orderBy(desc(visitorsTable.visitCount), desc(visitorsTable.lastVisit));
  }

  async deleteVisitor(id: number): Promise<void> {
    await db.delete(visitorsTable).where(eq(visitorsTable.id, id));
  }

  async deleteAllVisitors(): Promise<void> {
    await db.delete(visitorsTable);
  }
}

export const storage = new DatabaseStorage();
