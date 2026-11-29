import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { escalations } from "./escalation.model";
import { messages } from "./message.model";

export const escalationApprovalStatuses = ["pending", "approved", "rejected"] as const;

// Original founder responses and their AI-normalized versions.
export const escalationResponses = pgTable("escalation_responses", {
  id: uuid("id").primaryKey().defaultRandom(),
  escalationId: uuid("escalation_id").references(() => escalations.id),
  originalResponse: text("original_response").notNull(),
  normalizedResponse: text("normalized_response"),
  approvalStatus: varchar("approval_status", { length: 30, enum: escalationApprovalStatuses }),
  respondedBy: varchar("responded_by", { length: 255 }),
  responseMessageId: uuid("response_message_id").references(() => messages.id),
  approvedAt: timestamp("approved_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export type EscalationResponse = typeof escalationResponses.$inferSelect;
export type NewEscalationResponse = typeof escalationResponses.$inferInsert;
