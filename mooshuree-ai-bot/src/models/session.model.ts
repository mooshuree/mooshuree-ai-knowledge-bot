import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { employees } from "./employee.model";

export const sessionStatuses = ["active", "expired"] as const;

// Each session represents a five-minute inactivity window for an employee.
export const sessions = pgTable("sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  employeeId: uuid("employee_id").references(() => employees.id),
  status: varchar("status", { length: 30, enum: sessionStatuses }),
  startedAt: timestamp("started_at", { withTimezone: true }).defaultNow(),
  lastMessageAt: timestamp("last_message_at", { withTimezone: true }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  expiredAt: timestamp("expired_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;
