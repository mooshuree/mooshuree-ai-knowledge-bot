import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { departments } from "./department.model";
import { employees } from "./employee.model";
import { messages } from "./message.model";

export const escalationStatuses = [
  "pending",
  "responded",
  "awaiting_approval",
  "resolved",
  "rejected",
] as const;

// Questions the AI cannot answer, forwarded to founders.
export const escalations = pgTable("escalations", {
  id: uuid("id").primaryKey().defaultRandom(),
  employeeId: uuid("employee_id").references(() => employees.id),
  departmentId: uuid("department_id").references(() => departments.id),
  questionMessageId: uuid("question_message_id").references(() => messages.id),
  question: text("question").notNull(),
  status: varchar("status", { length: 30, enum: escalationStatuses }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type Escalation = typeof escalations.$inferSelect;
export type NewEscalation = typeof escalations.$inferInsert;
