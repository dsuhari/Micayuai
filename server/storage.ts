import { users, contactSubmissions, customers, videos, registeredUsers, type User, type InsertUser, type ContactSubmission, type InsertContactSubmission, type Customer, type InsertCustomer, type Video, type InsertVideo, type RegisteredUser, type InsertRegisteredUser, type AdminLoginCredentials } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  authenticateAdmin(credentials: AdminLoginCredentials): Promise<User | null>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  // Customer methods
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
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contactSubmissions: Map<number, ContactSubmission>;
  private customers: Map<number, Customer>;
  private videos: Map<number, Video>;
  private registeredUsers: Map<number, RegisteredUser>;
  private currentUserId: number;
  private currentContactId: number;
  private currentCustomerId: number;
  private currentVideoId: number;
  private currentRegisteredUserId: number;

  constructor() {
    this.users = new Map();
    this.contactSubmissions = new Map();
    this.customers = new Map();
    this.videos = new Map();
    this.registeredUsers = new Map();
    this.currentUserId = 1;
    this.currentCustomerId = 1;
    this.currentContactId = 1;
    this.currentVideoId = 1;
    this.currentRegisteredUserId = 1;
    
    // Create default admin user
    this.users.set(1, {
      id: 1,
      username: "admin",
      password: "admin"
    });
    
    // Create test user with course access
    this.users.set(2, {
      id: 2,
      username: "test",
      password: "test"
    });
    this.currentUserId = 3;

    // Add some sample registered users
    this.registeredUsers.set(1, {
      id: 1,
      email: "max.mustermann@example.com",
      firstName: "Max",
      lastName: "Mustermann",
      company: "TechCorp GmbH",
      registeredAt: new Date("2024-01-15"),
      isActive: true,
      source: "course-enrollment"
    });
    
    this.registeredUsers.set(2, {
      id: 2,
      email: "anna.schmidt@consulting.de",
      firstName: "Anna",
      lastName: "Schmidt",
      company: "Schmidt Consulting",
      registeredAt: new Date("2024-02-20"),
      isActive: true,
      source: "contact-form"
    });
    
    // Create test customer with course access (bypassing PayPal)
    this.customers.set(1, {
      id: 1,
      email: "test@test.com",
      name: "Test User",
      company: "Test Company",
      paymentId: null,
      enrolledAt: new Date(),
      hasAccess: true
    });
    this.currentCustomerId = 2;
    
    this.currentRegisteredUserId = 3;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async authenticateAdmin(credentials: AdminLoginCredentials): Promise<User | null> {
    const usersArray = Array.from(this.users.values());
    const user = usersArray.find(
      (user) => user.username === credentials.username && user.password === credentials.password
    );
    return user || null;
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = this.currentContactId++;
    const submission: ContactSubmission = {
      id,
      name: insertSubmission.name,
      email: insertSubmission.email,
      company: insertSubmission.company || null,
      service: insertSubmission.service || null,
      message: insertSubmission.message,
      submittedAt: new Date(),
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }

  // Customer methods
  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    return Array.from(this.customers.values()).find(
      (customer) => customer.email === email
    );
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = this.currentCustomerId++;
    const customer: Customer = {
      id,
      name: insertCustomer.name,
      email: insertCustomer.email,
      company: insertCustomer.company || null,
      paymentId: insertCustomer.paymentId || null,
      enrolledAt: new Date(),
      hasAccess: false,
    };
    this.customers.set(id, customer);
    return customer;
  }

  async updateCustomerAccess(id: number, hasAccess: boolean): Promise<Customer> {
    const customer = this.customers.get(id);
    if (!customer) {
      throw new Error("Customer not found");
    }
    const updatedCustomer = { ...customer, hasAccess };
    this.customers.set(id, updatedCustomer);
    return updatedCustomer;
  }

  // Video methods
  async getAllVideos(): Promise<Video[]> {
    return Array.from(this.videos.values()).filter(video => video.isActive);
  }

  async getVideoById(id: number): Promise<Video | undefined> {
    return this.videos.get(id);
  }

  async createVideo(insertVideo: InsertVideo): Promise<Video> {
    const id = this.currentVideoId++;
    const video: Video = {
      id,
      title: insertVideo.title,
      description: insertVideo.description || null,
      filename: insertVideo.filename,
      fileSize: insertVideo.fileSize || null,
      duration: insertVideo.duration || null,
      moduleNumber: insertVideo.moduleNumber || null,
      uploadedAt: new Date(),
      isActive: true,
    };
    this.videos.set(id, video);
    return video;
  }

  async updateVideo(id: number, updates: Partial<InsertVideo>): Promise<Video> {
    const video = this.videos.get(id);
    if (!video) {
      throw new Error("Video not found");
    }
    const updatedVideo = { ...video, ...updates };
    this.videos.set(id, updatedVideo);
    return updatedVideo;
  }

  async deleteVideo(id: number): Promise<boolean> {
    const video = this.videos.get(id);
    if (!video) {
      return false;
    }
    const updatedVideo = { ...video, isActive: false };
    this.videos.set(id, updatedVideo);
    return true;
  }

  // Registered User methods
  async getAllRegisteredUsers(): Promise<RegisteredUser[]> {
    return Array.from(this.registeredUsers.values()).filter(user => user.isActive);
  }

  async getRegisteredUserById(id: number): Promise<RegisteredUser | undefined> {
    return this.registeredUsers.get(id);
  }

  async getRegisteredUserByEmail(email: string): Promise<RegisteredUser | undefined> {
    return Array.from(this.registeredUsers.values()).find(user => user.email === email);
  }

  async createRegisteredUser(insertUser: InsertRegisteredUser): Promise<RegisteredUser> {
    const id = this.currentRegisteredUserId++;
    const user: RegisteredUser = {
      id,
      email: insertUser.email,
      firstName: insertUser.firstName || null,
      lastName: insertUser.lastName || null,
      company: insertUser.company || null,
      registeredAt: new Date(),
      isActive: true,
      source: insertUser.source || null,
    };
    this.registeredUsers.set(id, user);
    return user;
  }

  async updateRegisteredUser(id: number, updates: Partial<InsertRegisteredUser>): Promise<RegisteredUser> {
    const user = this.registeredUsers.get(id);
    if (!user) {
      throw new Error("User not found");
    }
    const updatedUser = { ...user, ...updates };
    this.registeredUsers.set(id, updatedUser);
    return updatedUser;
  }

  async deactivateRegisteredUser(id: number): Promise<boolean> {
    const user = this.registeredUsers.get(id);
    if (!user) {
      return false;
    }
    const updatedUser = { ...user, isActive: false };
    this.registeredUsers.set(id, updatedUser);
    return true;
  }
}

export const storage = new MemStorage();
