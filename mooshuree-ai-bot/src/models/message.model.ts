import { type AnyPgColumn, jsonb, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { employees } from "./employee.model";
import { sessions } from "./session.model";

export const messageSenderTypes = ["employee", "assistant", "founder"] as const;
export const messageTypes = ["text", "image", "audio", "document"] as const;

// Every incoming and outgoing WhatsApp message (employee, AI, founder).
export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  employeeId: uuid("employee_id").references(() => employees.id),
  sessionId: uuid("session_id").references(() => sessions.id),
  whatsappMessageId: varchar("whatsapp_message_id", { length: 255 }).unique(),
  senderType: varchar("sender_type", { length: 20, enum: messageSenderTypes }),
  messageType: varchar("message_type", { length: 30, enum: messageTypes }),
  content: text("content"),
  mediaUrl: text("media_url"),
  transcription: text("transcription"),
  replyToMessageId: uuid("reply_to_message_id").references((): AnyPgColumn => messages.id),
  metadata: jsonb("metadata").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export type Message = typeof messages.$inferSelect;
export type NewMessage = typeof messages.$inferInsert;
