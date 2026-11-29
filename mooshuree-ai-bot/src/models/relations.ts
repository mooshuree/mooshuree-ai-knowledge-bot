import { relations } from "drizzle-orm";
import { departments } from "./department.model";
import { employees } from "./employee.model";
import { knowledgeDocuments } from "./knowledge-document.model";
import { knowledgeChunks } from "./knowledge-chunk.model";
import { sessions } from "./session.model";
import { messages } from "./message.model";
import { escalations } from "./escalation.model";
import { escalationResponses } from "./escalation-response.model";

// Relations power Drizzle's relational query API (db.query.x.findMany({ with: ... })).
// They don't create anything in the database; the foreign keys live on the tables.

export const departmentsRelations = relations(departments, ({ many }) => ({
  employees: many(employees),
  knowledgeDocuments: many(knowledgeDocuments),
  escalations: many(escalations),
}));

export const employeesRelations = relations(employees, ({ one, many }) => ({
  department: one(departments, { fields: [employees.departmentId], references: [departments.id] }),
  sessions: many(sessions),
  messages: many(messages),
  escalations: many(escalations),
}));

export const knowledgeDocumentsRelations = relations(knowledgeDocuments, ({ one, many }) => ({
  department: one(departments, {
    fields: [knowledgeDocuments.departmentId],
    references: [departments.id],
  }),
  chunks: many(knowledgeChunks),
}));

export const knowledgeChunksRelations = relations(knowledgeChunks, ({ one }) => ({
  document: one(knowledgeDocuments, {
    fields: [knowledgeChunks.documentId],
    references: [knowledgeDocuments.id],
  }),
}));

export const sessionsRelations = relations(sessions, ({ one, many }) => ({
  employee: one(employees, { fields: [sessions.employeeId], references: [employees.id] }),
  messages: many(messages),
}));

export const messagesRelations = relations(messages, ({ one, many }) => ({
  employee: one(employees, { fields: [messages.employeeId], references: [employees.id] }),
  session: one(sessions, { fields: [messages.sessionId], references: [sessions.id] }),
  replyTo: one(messages, {
    fields: [messages.replyToMessageId],
    references: [messages.id],
    relationName: "message_replies",
  }),
  replies: many(messages, { relationName: "message_replies" }),
}));

export const escalationsRelations = relations(escalations, ({ one, many }) => ({
  employee: one(employees, { fields: [escalations.employeeId], references: [employees.id] }),
  department: one(departments, {
    fields: [escalations.departmentId],
    references: [departments.id],
  }),
  questionMessage: one(messages, {
    fields: [escalations.questionMessageId],
    references: [messages.id],
  }),
  responses: many(escalationResponses),
}));

export const escalationResponsesRelations = relations(escalationResponses, ({ one }) => ({
  escalation: one(escalations, {
    fields: [escalationResponses.escalationId],
    references: [escalations.id],
  }),
  responseMessage: one(messages, {
    fields: [escalationResponses.responseMessageId],
    references: [messages.id],
  }),
}));
