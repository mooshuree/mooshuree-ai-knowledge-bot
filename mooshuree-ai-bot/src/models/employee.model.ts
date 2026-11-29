import { boolean, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { departments } from "./department.model";

export const employees = pgTable("employees", {
  id: uuid("id").primaryKey().defaultRandom(),
  biginUserId: varchar("bigin_user_id", { length: 100 }).unique().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  phoneNumber: varchar("phone_number", { length: 20 }).unique().notNull(),
  departmentId: uuid("department_id").references(() => departments.id),
  isActive: boolean("is_active").default(true),
  lastSyncedAt: timestamp("last_synced_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type Employee = typeof employees.$inferSelect;
export type NewEmployee = typeof employees.$inferInsert;
