import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role").default("user"), // user, admin, sarpanch
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Village information
export const villages = pgTable("villages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  district: varchar("district").notNull(),
  state: varchar("state").notNull(),
  population: integer("population"),
  households: integer("households"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Meetings
export const meetingStatusEnum = pgEnum("meeting_status", ["scheduled", "completed", "cancelled"]);

export const meetings = pgTable("meetings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  date: timestamp("date").notNull(),
  duration: integer("duration"), // in minutes
  location: varchar("location"),
  agenda: text("agenda"),
  status: meetingStatusEnum("status").default("scheduled"),
  minutesUrl: varchar("minutes_url"), // PDF file URL
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Meeting votes/opinions
export const meetingVotes = pgTable("meeting_votes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  meetingId: varchar("meeting_id").notNull().references(() => meetings.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  agendaItem: varchar("agenda_item").notNull(),
  vote: varchar("vote"), // yes, no, abstain
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Government schemes
export const schemes = pgTable("schemes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  eligibilityCriteria: text("eligibility_criteria"),
  benefits: text("benefits"),
  applicationProcess: text("application_process"),
  documentsRequired: text("documents_required"),
  isActive: boolean("is_active").default(true),
  beneficiaryCount: integer("beneficiary_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Projects
export const projectStatusEnum = pgEnum("project_status", ["planning", "in_progress", "completed", "on_hold"]);

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  budget: decimal("budget", { precision: 12, scale: 2 }).notNull(),
  spent: decimal("spent", { precision: 12, scale: 2 }).default("0"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  completionPercentage: integer("completion_percentage").default(0),
  status: projectStatusEnum("status").default("planning"),
  category: varchar("category"), // infrastructure, welfare, administration
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Complaints
export const complaintStatusEnum = pgEnum("complaint_status", ["pending", "in_progress", "resolved", "closed"]);
export const complaintPriorityEnum = pgEnum("complaint_priority", ["low", "medium", "high", "urgent"]);

export const complaints = pgTable("complaints", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  trackingId: varchar("tracking_id").unique().notNull(), // User-facing ID
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  category: varchar("category"), // infrastructure, sanitation, water, electricity, etc.
  priority: complaintPriorityEnum("priority").default("medium"),
  status: complaintStatusEnum("status").default("pending"),
  submittedBy: varchar("submitted_by").references(() => users.id),
  isAnonymous: boolean("is_anonymous").default(false),
  contactInfo: varchar("contact_info"), // phone/email for anonymous complaints
  assignedTo: varchar("assigned_to").references(() => users.id),
  resolution: text("resolution"),
  resolvedAt: timestamp("resolved_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Digital records/documents
export const recordTypeEnum = pgEnum("record_type", ["resolution", "minutes", "certificate", "report", "application", "other"]);

export const records = pgTable("records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  type: recordTypeEnum("type").notNull(),
  fileUrl: varchar("file_url").notNull(),
  fileName: varchar("file_name").notNull(),
  fileSize: integer("file_size"), // in bytes
  uploadedBy: varchar("uploaded_by").references(() => users.id),
  isPublic: boolean("is_public").default(true),
  tags: text("tags"), // comma-separated tags
  createdAt: timestamp("created_at").defaultNow(),
});

// Contacts
export const contactTypeEnum = pgEnum("contact_type", ["official", "emergency", "service"]);

export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  position: varchar("position"),
  department: varchar("department"),
  phone: varchar("phone"),
  email: varchar("email"),
  address: text("address"),
  type: contactTypeEnum("type").default("official"),
  isActive: boolean("is_active").default(true),
  availability: varchar("availability"), // e.g., "9 AM - 5 PM"
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Notifications/Announcements
export const notificationTypeEnum = pgEnum("notification_type", ["announcement", "alert", "emergency", "update"]);

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  content: text("content").notNull(),
  type: notificationTypeEnum("type").default("announcement"),
  priority: varchar("priority").default("normal"), // normal, high, urgent
  isActive: boolean("is_active").default(true),
  publishedBy: varchar("published_by").references(() => users.id),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Fund allocation tracking
export const funds = pgTable("funds", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: varchar("category").notNull(), // infrastructure, welfare, administration
  allocated: decimal("allocated", { precision: 12, scale: 2 }).notNull(),
  spent: decimal("spent", { precision: 12, scale: 2 }).default("0"),
  fiscalYear: varchar("fiscal_year").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  votes: many(meetingVotes),
  complaints: many(complaints),
  assignedComplaints: many(complaints),
  records: many(records),
  notifications: many(notifications),
}));

export const meetingsRelations = relations(meetings, ({ many }) => ({
  votes: many(meetingVotes),
}));

export const meetingVotesRelations = relations(meetingVotes, ({ one }) => ({
  meeting: one(meetings, {
    fields: [meetingVotes.meetingId],
    references: [meetings.id],
  }),
  user: one(users, {
    fields: [meetingVotes.userId],
    references: [users.id],
  }),
}));

export const complaintsRelations = relations(complaints, ({ one }) => ({
  submitter: one(users, {
    fields: [complaints.submittedBy],
    references: [users.id],
  }),
  assignee: one(users, {
    fields: [complaints.assignedTo],
    references: [users.id],
  }),
}));

export const recordsRelations = relations(records, ({ one }) => ({
  uploader: one(users, {
    fields: [records.uploadedBy],
    references: [users.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  publisher: one(users, {
    fields: [notifications.publishedBy],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMeetingSchema = createInsertSchema(meetings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMeetingVoteSchema = createInsertSchema(meetingVotes).omit({
  id: true,
  createdAt: true,
});

export const insertSchemeSchema = createInsertSchema(schemes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertComplaintSchema = createInsertSchema(complaints).omit({
  id: true,
  trackingId: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRecordSchema = createInsertSchema(records).omit({
  id: true,
  createdAt: true,
});

export const insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertFundSchema = createInsertSchema(funds).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Village = typeof villages.$inferSelect;
export type InsertVillage = typeof villages.$inferInsert;
export type Meeting = typeof meetings.$inferSelect;
export type InsertMeeting = z.infer<typeof insertMeetingSchema>;
export type MeetingVote = typeof meetingVotes.$inferSelect;
export type InsertMeetingVote = z.infer<typeof insertMeetingVoteSchema>;
export type Scheme = typeof schemes.$inferSelect;
export type InsertScheme = z.infer<typeof insertSchemeSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Complaint = typeof complaints.$inferSelect;
export type InsertComplaint = z.infer<typeof insertComplaintSchema>;
export type Record = typeof records.$inferSelect;
export type InsertRecord = z.infer<typeof insertRecordSchema>;
export type Contact = typeof contacts.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Fund = typeof funds.$inferSelect;
export type InsertFund = z.infer<typeof insertFundSchema>;
