import {
  users,
  meetings,
  meetingVotes,
  schemes,
  projects,
  complaints,
  records,
  contacts,
  notifications,
  funds,
  type User,
  type UpsertUser,
  type Meeting,
  type InsertMeeting,
  type MeetingVote,
  type InsertMeetingVote,
  type Scheme,
  type InsertScheme,
  type Project,
  type InsertProject,
  type Complaint,
  type InsertComplaint,
  type Record,
  type InsertRecord,
  type Contact,
  type InsertContact,
  type Notification,
  type InsertNotification,
  type Fund,
  type InsertFund,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, like, sql } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Meeting operations
  getMeetings(): Promise<Meeting[]>;
  getMeeting(id: string): Promise<Meeting | undefined>;
  createMeeting(meeting: InsertMeeting): Promise<Meeting>;
  updateMeeting(id: string, meeting: Partial<InsertMeeting>): Promise<Meeting>;
  deleteMeeting(id: string): Promise<void>;
  
  // Meeting vote operations
  submitVote(vote: InsertMeetingVote): Promise<MeetingVote>;
  getMeetingVotes(meetingId: string): Promise<MeetingVote[]>;
  
  // Scheme operations
  getSchemes(): Promise<Scheme[]>;
  getScheme(id: string): Promise<Scheme | undefined>;
  createScheme(scheme: InsertScheme): Promise<Scheme>;
  updateScheme(id: string, scheme: Partial<InsertScheme>): Promise<Scheme>;
  
  // Project operations
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project>;
  
  // Complaint operations
  getComplaints(): Promise<Complaint[]>;
  getComplaint(id: string): Promise<Complaint | undefined>;
  getComplaintByTrackingId(trackingId: string): Promise<Complaint | undefined>;
  createComplaint(complaint: InsertComplaint): Promise<Complaint>;
  updateComplaint(id: string, complaint: Partial<Complaint>): Promise<Complaint>;
  
  // Record operations
  getRecords(): Promise<Record[]>;
  getRecord(id: string): Promise<Record | undefined>;
  createRecord(record: InsertRecord): Promise<Record>;
  deleteRecord(id: string): Promise<void>;
  
  // Contact operations
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
  updateContact(id: string, contact: Partial<InsertContact>): Promise<Contact>;
  
  // Notification operations
  getNotifications(): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  updateNotification(id: string, notification: Partial<InsertNotification>): Promise<Notification>;
  
  // Fund operations
  getFunds(): Promise<Fund[]>;
  createFund(fund: InsertFund): Promise<Fund>;
  updateFund(id: string, fund: Partial<InsertFund>): Promise<Fund>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Meeting operations
  async getMeetings(): Promise<Meeting[]> {
    return await db.select().from(meetings).orderBy(desc(meetings.date));
  }

  async getMeeting(id: string): Promise<Meeting | undefined> {
    const [meeting] = await db.select().from(meetings).where(eq(meetings.id, id));
    return meeting;
  }

  async createMeeting(meeting: InsertMeeting): Promise<Meeting> {
    const [newMeeting] = await db.insert(meetings).values(meeting).returning();
    return newMeeting;
  }

  async updateMeeting(id: string, meeting: Partial<InsertMeeting>): Promise<Meeting> {
    const [updatedMeeting] = await db
      .update(meetings)
      .set({ ...meeting, updatedAt: new Date() })
      .where(eq(meetings.id, id))
      .returning();
    return updatedMeeting;
  }

  async deleteMeeting(id: string): Promise<void> {
    await db.delete(meetings).where(eq(meetings.id, id));
  }

  // Meeting vote operations
  async submitVote(vote: InsertMeetingVote): Promise<MeetingVote> {
    const [newVote] = await db.insert(meetingVotes).values(vote).returning();
    return newVote;
  }

  async getMeetingVotes(meetingId: string): Promise<MeetingVote[]> {
    return await db.select().from(meetingVotes).where(eq(meetingVotes.meetingId, meetingId));
  }

  // Scheme operations
  async getSchemes(): Promise<Scheme[]> {
    return await db.select().from(schemes).where(eq(schemes.isActive, true));
  }

  async getScheme(id: string): Promise<Scheme | undefined> {
    const [scheme] = await db.select().from(schemes).where(eq(schemes.id, id));
    return scheme;
  }

  async createScheme(scheme: InsertScheme): Promise<Scheme> {
    const [newScheme] = await db.insert(schemes).values(scheme).returning();
    return newScheme;
  }

  async updateScheme(id: string, scheme: Partial<InsertScheme>): Promise<Scheme> {
    const [updatedScheme] = await db
      .update(schemes)
      .set({ ...scheme, updatedAt: new Date() })
      .where(eq(schemes.id, id))
      .returning();
    return updatedScheme;
  }

  // Project operations
  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects).orderBy(desc(projects.createdAt));
  }

  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db.insert(projects).values(project).returning();
    return newProject;
  }

  async updateProject(id: string, project: Partial<InsertProject>): Promise<Project> {
    const [updatedProject] = await db
      .update(projects)
      .set({ ...project, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return updatedProject;
  }

  // Complaint operations
  async getComplaints(): Promise<Complaint[]> {
    return await db.select().from(complaints).orderBy(desc(complaints.createdAt));
  }

  async getComplaint(id: string): Promise<Complaint | undefined> {
    const [complaint] = await db.select().from(complaints).where(eq(complaints.id, id));
    return complaint;
  }

  async getComplaintByTrackingId(trackingId: string): Promise<Complaint | undefined> {
    const [complaint] = await db.select().from(complaints).where(eq(complaints.trackingId, trackingId));
    return complaint;
  }

  async createComplaint(complaint: InsertComplaint): Promise<Complaint> {
    // Generate unique tracking ID
    const trackingId = `GS${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    const [newComplaint] = await db
      .insert(complaints)
      .values({ ...complaint, trackingId })
      .returning();
    return newComplaint;
  }

  async updateComplaint(id: string, complaint: Partial<Complaint>): Promise<Complaint> {
    const [updatedComplaint] = await db
      .update(complaints)
      .set({ ...complaint, updatedAt: new Date() })
      .where(eq(complaints.id, id))
      .returning();
    return updatedComplaint;
  }

  // Record operations
  async getRecords(): Promise<Record[]> {
    return await db.select().from(records).where(eq(records.isPublic, true)).orderBy(desc(records.createdAt));
  }

  async getRecord(id: string): Promise<Record | undefined> {
    const [record] = await db.select().from(records).where(eq(records.id, id));
    return record;
  }

  async createRecord(record: InsertRecord): Promise<Record> {
    const [newRecord] = await db.insert(records).values(record).returning();
    return newRecord;
  }

  async deleteRecord(id: string): Promise<void> {
    await db.delete(records).where(eq(records.id, id));
  }

  // Contact operations
  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts).where(eq(contacts.isActive, true));
  }

  async createContact(contact: InsertContact): Promise<Contact> {
    const [newContact] = await db.insert(contacts).values(contact).returning();
    return newContact;
  }

  async updateContact(id: string, contact: Partial<InsertContact>): Promise<Contact> {
    const [updatedContact] = await db
      .update(contacts)
      .set({ ...contact, updatedAt: new Date() })
      .where(eq(contacts.id, id))
      .returning();
    return updatedContact;
  }

  // Notification operations
  async getNotifications(): Promise<Notification[]> {
    return await db
      .select()
      .from(notifications)
      .where(and(eq(notifications.isActive, true), sql`${notifications.expiresAt} IS NULL OR ${notifications.expiresAt} > NOW()`))
      .orderBy(desc(notifications.createdAt));
  }

  async createNotification(notification: InsertNotification): Promise<Notification> {
    const [newNotification] = await db.insert(notifications).values(notification).returning();
    return newNotification;
  }

  async updateNotification(id: string, notification: Partial<InsertNotification>): Promise<Notification> {
    const [updatedNotification] = await db
      .update(notifications)
      .set({ ...notification, updatedAt: new Date() })
      .where(eq(notifications.id, id))
      .returning();
    return updatedNotification;
  }

  // Fund operations
  async getFunds(): Promise<Fund[]> {
    return await db.select().from(funds).orderBy(desc(funds.fiscalYear));
  }

  async createFund(fund: InsertFund): Promise<Fund> {
    const [newFund] = await db.insert(funds).values(fund).returning();
    return newFund;
  }

  async updateFund(id: string, fund: Partial<InsertFund>): Promise<Fund> {
    const [updatedFund] = await db
      .update(funds)
      .set({ ...fund, updatedAt: new Date() })
      .where(eq(funds.id, id))
      .returning();
    return updatedFund;
  }
}

export const storage = new DatabaseStorage();
