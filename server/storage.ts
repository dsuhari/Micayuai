import { users, contactSubmissions, customers, videos, registeredUsers, purchases, modules, type User, type InsertUser, type ContactSubmission, type InsertContactSubmission, type Customer, type InsertCustomer, type Video, type InsertVideo, type RegisteredUser, type InsertRegisteredUser, type Purchase, type InsertPurchase, type Module, type InsertModule, type AdminLoginCredentials } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  authenticateAdmin(credentials: AdminLoginCredentials): Promise<User | null>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  // Customer methods
  getAllCustomers(): Promise<Customer[]>;
  getCustomerByEmail(email: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomerAccess(id: number, hasAccess: boolean): Promise<Customer>;
  // Video methods
  getAllVideos(): Promise<Video[]>;
  getVideoById(id: number): Promise<Video | undefined>;
  createVideo(video: InsertVideo): Promise<Video>;
  updateVideo(id: number, updates: Partial<InsertVideo>): Promise<Video>;
  deleteVideo(id: number): Promise<boolean>;
  // Registered User methods
  getAllRegisteredUsers(): Promise<RegisteredUser[]>;
  getRegisteredUserById(id: number): Promise<RegisteredUser | undefined>;
  getRegisteredUserByEmail(email: string): Promise<RegisteredUser | undefined>;
  createRegisteredUser(user: InsertRegisteredUser): Promise<RegisteredUser>;
  updateRegisteredUser(id: number, updates: Partial<InsertRegisteredUser>): Promise<RegisteredUser>;
  deactivateRegisteredUser(id: number): Promise<boolean>;
  // Purchase methods
  getAllPurchases(): Promise<Purchase[]>;
  getPurchasesByCustomerId(customerId: number): Promise<Purchase[]>;
  getPurchasesByVideoId(videoId: number): Promise<Purchase[]>;
  createPurchase(purchase: InsertPurchase): Promise<Purchase>;
  getPurchaseById(id: number): Promise<Purchase | undefined>;
  // Module methods
  getAllModules(): Promise<Module[]>;
  getModuleById(id: number): Promise<Module | undefined>;
  getModuleByNumber(moduleNumber: string): Promise<Module | undefined>;
  createModule(module: InsertModule): Promise<Module>;
  updateModule(id: number, updates: Partial<InsertModule>): Promise<Module>;
  deleteModule(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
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
      .values(insertUser)
      .returning();
    return user;
  }

  async authenticateAdmin(credentials: AdminLoginCredentials): Promise<User | null> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.username, credentials.username));
    
    if (user && user.password === credentials.password) {
      return user;
    }
    return null;
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const [submission] = await db
      .insert(contactSubmissions)
      .values(insertSubmission)
      .returning();
    return submission;
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return await db.select().from(contactSubmissions);
  }

  // Customer methods
  async getAllCustomers(): Promise<Customer[]> {
    return await db.select().from(customers);
  }

  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.email, email));
    return customer || undefined;
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const [customer] = await db
      .insert(customers)
      .values(insertCustomer)
      .returning();
    return customer;
  }

  async updateCustomerAccess(id: number, hasAccess: boolean): Promise<Customer> {
    const [customer] = await db
      .update(customers)
      .set({ hasAccess })
      .where(eq(customers.id, id))
      .returning();
    
    if (!customer) {
      throw new Error("Customer not found");
    }
    return customer;
  }

  // Video methods
  async getAllVideos(): Promise<Video[]> {
    return await db.select().from(videos).where(eq(videos.isActive, true));
  }

  async getVideoById(id: number): Promise<Video | undefined> {
    const [video] = await db.select().from(videos).where(eq(videos.id, id));
    return video || undefined;
  }

  async createVideo(insertVideo: InsertVideo): Promise<Video> {
    const [video] = await db
      .insert(videos)
      .values(insertVideo)
      .returning();
    return video;
  }

  async updateVideo(id: number, updates: Partial<InsertVideo>): Promise<Video> {
    const [video] = await db
      .update(videos)
      .set(updates)
      .where(eq(videos.id, id))
      .returning();
    
    if (!video) {
      throw new Error("Video not found");
    }
    return video;
  }

  async deleteVideo(id: number): Promise<boolean> {
    const [video] = await db
      .update(videos)
      .set({ isActive: false })
      .where(eq(videos.id, id))
      .returning();
    
    return !!video;
  }

  // Registered User methods
  async getAllRegisteredUsers(): Promise<RegisteredUser[]> {
    return await db.select().from(registeredUsers).where(eq(registeredUsers.isActive, true));
  }

  async getRegisteredUserById(id: number): Promise<RegisteredUser | undefined> {
    const [user] = await db.select().from(registeredUsers).where(eq(registeredUsers.id, id));
    return user || undefined;
  }

  async getRegisteredUserByEmail(email: string): Promise<RegisteredUser | undefined> {
    const [user] = await db.select().from(registeredUsers).where(eq(registeredUsers.email, email));
    return user || undefined;
  }

  async createRegisteredUser(insertUser: InsertRegisteredUser): Promise<RegisteredUser> {
    const [user] = await db
      .insert(registeredUsers)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateRegisteredUser(id: number, updates: Partial<InsertRegisteredUser>): Promise<RegisteredUser> {
    const [user] = await db
      .update(registeredUsers)
      .set(updates)
      .where(eq(registeredUsers.id, id))
      .returning();
    
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  async deactivateRegisteredUser(id: number): Promise<boolean> {
    const [user] = await db
      .update(registeredUsers)
      .set({ isActive: false })
      .where(eq(registeredUsers.id, id))
      .returning();
    
    return !!user;
  }

  // Purchase methods
  async getAllPurchases(): Promise<Purchase[]> {
    return await db.select().from(purchases);
  }

  async getPurchasesByCustomerId(customerId: number): Promise<Purchase[]> {
    return await db.select().from(purchases).where(eq(purchases.customerId, customerId));
  }

  async getPurchasesByVideoId(videoId: number): Promise<Purchase[]> {
    return await db.select().from(purchases).where(eq(purchases.videoId, videoId));
  }

  async createPurchase(insertPurchase: InsertPurchase): Promise<Purchase> {
    const [purchase] = await db
      .insert(purchases)
      .values(insertPurchase)
      .returning();
    return purchase;
  }

  async getPurchaseById(id: number): Promise<Purchase | undefined> {
    const [purchase] = await db.select().from(purchases).where(eq(purchases.id, id));
    return purchase || undefined;
  }

  // Module methods
  async getAllModules(): Promise<Module[]> {
    return await db.select().from(modules).orderBy(modules.orderIndex);
  }

  async getModuleById(id: number): Promise<Module | undefined> {
    const [module] = await db.select().from(modules).where(eq(modules.id, id));
    return module || undefined;
  }

  async getModuleByNumber(moduleNumber: string): Promise<Module | undefined> {
    const [module] = await db.select().from(modules).where(eq(modules.moduleNumber, moduleNumber));
    return module || undefined;
  }

  async createModule(insertModule: InsertModule): Promise<Module> {
    const [module] = await db
      .insert(modules)
      .values({
        ...insertModule,
        updatedAt: new Date(),
      })
      .returning();
    return module;
  }

  async updateModule(id: number, updates: Partial<InsertModule>): Promise<Module> {
    const [module] = await db
      .update(modules)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(modules.id, id))
      .returning();
    return module;
  }

  async deleteModule(id: number): Promise<boolean> {
    const result = await db.delete(modules).where(eq(modules.id, id));
    return (result.rowCount || 0) > 0;
  }
}

export const storage = new DatabaseStorage();