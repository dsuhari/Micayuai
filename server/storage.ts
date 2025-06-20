import { users, contactSubmissions, customers, type User, type InsertUser, type ContactSubmission, type InsertContactSubmission, type Customer, type InsertCustomer, type AdminLoginCredentials } from "@shared/schema";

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
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contactSubmissions: Map<number, ContactSubmission>;
  private customers: Map<number, Customer>;
  private currentUserId: number;
  private currentContactId: number;
  private currentCustomerId: number;

  constructor() {
    this.users = new Map();
    this.contactSubmissions = new Map();
    this.customers = new Map();
    this.currentUserId = 1;
    this.currentCustomerId = 1;
    this.currentContactId = 1;
    
    // Create default admin user
    this.users.set(1, {
      id: 1,
      username: "admin",
      password: "admin"
    });
    this.currentUserId = 2;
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
      ...insertCustomer,
      id,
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
}

export const storage = new MemStorage();
