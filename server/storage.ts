import { type User, type InsertUser, type ChatSession, type InsertChatSession, type ChatMessage, type InsertChatMessage, users, chatSessions, chatMessages } from "@shared/schema";
import { randomUUID } from "crypto";
import * as fs from "fs";
import * as path from "path";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const SESSIONS_FILE = path.join(DATA_DIR, "sessions.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize files if they don't exist
[USERS_FILE, SESSIONS_FILE, MESSAGES_FILE].forEach(file => {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([]), 'utf8');
  }
});

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createChatSession(session: InsertChatSession): Promise<ChatSession>;
  getChatSessionsByUserId(userId: string): Promise<ChatSession[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessagesBySessionId(sessionId: string): Promise<ChatMessage[]>;
  getUserStats(userId: string): Promise<{
    totalChats: number;
    totalMessages: number;
    imagesAnalyzed: number;
  }>;
}

export class FileStorage implements IStorage {
  private readFile<T>(filePath: string): T[] {
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  private writeFile<T>(filePath: string, data: T[]): void {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  }

  async getUser(id: string): Promise<User | undefined> {
    const users = this.readFile<User>(USERS_FILE);
    return users.find(user => user.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const users = this.readFile<User>(USERS_FILE);
    return users.find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const users = this.readFile<User>(USERS_FILE);
    const user: User = {
      ...insertUser,
      id: randomUUID(),
      displayName: insertUser.displayName || null,
      email: insertUser.email || null,
      preferences: {},
      createdAt: new Date(),
      lastActiveAt: new Date(),
    };
    users.push(user);
    this.writeFile(USERS_FILE, users);
    return user;
  }

  async createChatSession(insertSession: InsertChatSession): Promise<ChatSession> {
    const sessions = this.readFile<ChatSession>(SESSIONS_FILE);
    const session: ChatSession = {
      ...insertSession,
      id: randomUUID(),
      title: insertSession.title || "New Conversation",
      summary: insertSession.summary || null,
      lastMessageAt: new Date(),
      createdAt: new Date(),
    };
    sessions.push(session);
    this.writeFile(SESSIONS_FILE, sessions);
    return session;
  }

  async getChatSessionsByUserId(userId: string): Promise<ChatSession[]> {
    const sessions = this.readFile<ChatSession>(SESSIONS_FILE);
    return sessions.filter(session => session.userId === userId);
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const messages = this.readFile<ChatMessage>(MESSAGES_FILE);
    const message: ChatMessage = {
      ...insertMessage,
      imageData: insertMessage.imageData || null,
      id: randomUUID(),
      createdAt: new Date(),
    };
    messages.push(message);
    this.writeFile(MESSAGES_FILE, messages);
    return message;
  }

  async getChatMessagesBySessionId(sessionId: string): Promise<ChatMessage[]> {
    const messages = this.readFile<ChatMessage>(MESSAGES_FILE);
    return messages.filter(message => message.sessionId === sessionId);
  }

  async getUserStats(userId: string): Promise<{
    totalChats: number;
    totalMessages: number;
    imagesAnalyzed: number;
  }> {
    const sessions = await this.getChatSessionsByUserId(userId);
    const allMessages = this.readFile<ChatMessage>(MESSAGES_FILE);
    const userMessages = allMessages.filter(msg => 
      sessions.some(session => session.sessionId === msg.sessionId)
    );
    
    return {
      totalChats: sessions.length,
      totalMessages: userMessages.filter(msg => msg.role === 'user').length,
      imagesAnalyzed: userMessages.filter(msg => msg.imageData).length,
    };
  }
}

// DatabaseStorage implementation using PostgreSQL
export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        username: insertUser.username,
        password: insertUser.password,
        displayName: insertUser.displayName,
        email: insertUser.email,
        preferences: {},
        lastActiveAt: new Date(),
      })
      .returning();
    return user;
  }

  async createChatSession(insertSession: InsertChatSession): Promise<ChatSession> {
    const [session] = await db
      .insert(chatSessions)
      .values({
        userId: insertSession.userId,
        sessionId: insertSession.sessionId,
        title: insertSession.title || "New Conversation",
        summary: insertSession.summary,
        lastMessageAt: new Date(),
      })
      .returning();
    return session;
  }

  async getChatSessionsByUserId(userId: string): Promise<ChatSession[]> {
    return await db
      .select()
      .from(chatSessions)
      .where(eq(chatSessions.userId, userId))
      .orderBy(chatSessions.lastMessageAt);
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const [message] = await db
      .insert(chatMessages)
      .values({
        sessionId: insertMessage.sessionId,
        role: insertMessage.role,
        content: insertMessage.content,
        imageData: insertMessage.imageData,
      })
      .returning();

    // Update session's lastMessageAt
    await db
      .update(chatSessions)
      .set({ lastMessageAt: new Date() })
      .where(eq(chatSessions.sessionId, insertMessage.sessionId));

    return message;
  }

  async getChatMessagesBySessionId(sessionId: string): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.sessionId, sessionId))
      .orderBy(chatMessages.createdAt);
  }

  async getUserStats(userId: string): Promise<{
    totalChats: number;
    totalMessages: number;
    imagesAnalyzed: number;
  }> {
    const sessions = await this.getChatSessionsByUserId(userId);
    const sessionIds = sessions.map(s => s.sessionId);
    
    if (sessionIds.length === 0) {
      return { totalChats: 0, totalMessages: 0, imagesAnalyzed: 0 };
    }

    const messages = await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.role, 'user'));

    const userMessages = messages.filter(msg => sessionIds.includes(msg.sessionId));
    
    return {
      totalChats: sessions.length,
      totalMessages: userMessages.length,
      imagesAnalyzed: userMessages.filter(msg => msg.imageData).length,
    };
  }
}

export const storage = new DatabaseStorage();
