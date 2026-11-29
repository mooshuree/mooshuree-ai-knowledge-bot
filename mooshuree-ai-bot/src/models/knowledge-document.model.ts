import { integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { departments } from "./department.model";

export const knowledgeDocumentSourceTypes = ["text", "pdf"] as const;
export const knowledgeDocumentStatuses = ["processing", "active", "failed", "archived"] as const;

export const knowledgeDocuments = pgTable("knowledge_documents", {
  id: uuid("id").primaryKey().defaultRandom(),
  departmentId: uuid("department_id").references(() => departments.id),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  sourceType: varchar("source_type", { length: 30, enum: knowledgeDocumentSourceTypes }),
  sourceFileUrl: text("source_file_url"),
  originalContent: text("original_content"),
  version: integer("version").default(1),
  status: varchar("status", { length: 30, enum: knowledgeDocumentStatuses }),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type KnowledgeDocument = typeof knowledgeDocuments.$inferSelect;
export type NewKnowledgeDocument = typeof knowledgeDocuments.$inferInsert;
