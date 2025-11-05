import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertVideoSchema, insertRegisteredUserSchema, insertPurchaseSchema, insertModuleSchema, adminLoginSchema, type Video, type RegisteredUser, type Purchase, type Module } from "@shared/schema";
import { z } from "zod";
import { sendContactEmail } from "./email";
import { createPaypalOrder, capturePaypalOrder, loadPaypalDefault } from "./paypal";
import { getSignedUrl } from "./elevenlabs";
import multer from "multer";
import path from "path";
import fs from "fs";

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), 'uploads', 'videos');

// Ensure upload directory exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage_multer = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({
  storage: storage_multer,
  limits: {
    fileSize: 500 * 1024 * 1024, // 500MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept video files
    if (file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Nur Video-Dateien sind erlaubt!'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve uploaded videos as static files
  app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
  
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      // If this is a course registration or coaching inquiry, also create a registered user
      if (validatedData.service === "course-enrollment" || 
          validatedData.service === "data-ai-coaching" ||
          validatedData.service === "Enterprise Architecture Course Registration" ||
          (validatedData.message && validatedData.message.includes("Course Registration"))) {
        
        try {
          // Check if user already exists
          const existingUser = await storage.getRegisteredUserByEmail(validatedData.email);
          
          if (!existingUser) {
            // Extract first and last name from full name if possible
            const nameParts = validatedData.name.trim().split(" ");
            const firstName = nameParts[0] || "";
            const lastName = nameParts.slice(1).join(" ") || "";
            
            const userSource = validatedData.service === "data-ai-coaching" ? "data-ai-coaching" : "course-enrollment";
            
            await storage.createRegisteredUser({
              email: validatedData.email,
              firstName: firstName || null,
              lastName: lastName || null,
              company: validatedData.company || null,
              source: userSource
            });
          }
        } catch (userError) {
          console.error("Failed to create registered user:", userError);
          // Continue with contact submission even if user creation fails
        }
      }
      
      // Send email notification
      const emailSent = await sendContactEmail({
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company,
        message: validatedData.message
      });

      if (!emailSent) {
        console.error("Failed to send email notification");
      }

      res.json({ success: true, message: "Thank you for your course inquiry. We will contact you shortly." });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Invalid form data", errors: error.errors });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
      }
    }
  });

  // Customer login endpoint (for course access)
  app.post("/api/customer/login", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ success: false, message: "Email ist erforderlich" });
      }

      // Check if customer exists and has purchases
      const customer = await storage.getCustomerByEmail(email);
      
      if (!customer) {
        return res.status(404).json({ success: false, message: "Kunde nicht gefunden oder keine Käufe vorhanden" });
      }

      if (!customer.hasAccess) {
        return res.status(403).json({ success: false, message: "Kein Kurszugang vorhanden" });
      }

      // Check if customer has any purchases
      const purchases = await storage.getPurchasesByCustomerId(customer.id);
      
      res.json({ 
        success: true, 
        message: "Login erfolgreich",
        user: { 
          id: customer.id, 
          email: customer.email, 
          name: customer.name,
          company: customer.company 
        },
        hasAccess: true,
        purchaseCount: purchases.length
      });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Test user login endpoint (bypasses PayPal for test access)
  app.post("/api/test/login", async (req, res) => {
    try {
      const { email } = req.body;
      
      // For test purposes, allow access with test@test.com
      if (email === "test@test.com") {
        const customer = await storage.getCustomerByEmail(email);
        if (customer) {
          res.json({ 
            success: true, 
            message: "Test login successful - course access granted",
            user: { 
              id: customer.id, 
              email: customer.email, 
              name: customer.name,
              company: customer.company 
            },
            hasAccess: true
          });
        } else {
          res.status(404).json({ success: false, message: "Test customer not found" });
        }
      } else {
        res.status(401).json({ success: false, message: "Invalid test credentials" });
      }
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Admin login endpoint
  app.post("/api/admin/login", async (req, res) => {
    try {
      const credentials = adminLoginSchema.parse(req.body);
      const user = await storage.authenticateAdmin(credentials);
      
      if (user) {
        // In a real app, you'd use proper session management or JWT
        // For this demo, we'll just return success with user info
        res.json({ 
          success: true, 
          message: "Login successful",
          user: { id: user.id, username: user.username }
        });
      } else {
        res.status(401).json({ success: false, message: "Invalid username or password" });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Invalid login data", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: "Internal server error" });
      }
    }
  });

  // Get all contact submissions (for admin purposes)
  app.get("/api/contact-submissions", async (req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Video management endpoints
  app.get("/api/videos", async (req, res) => {
    try {
      const videos = await storage.getAllVideos();
      res.json(videos);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Get videos accessible to a specific customer by email
  app.get("/api/videos/customer/:email", async (req, res) => {
    try {
      const email = req.params.email;
      const customer = await storage.getCustomerByEmail(email);
      
      if (!customer) {
        return res.json([]); // No customer found, no access
      }

      const purchases = await storage.getPurchasesByCustomerId(customer.id);
      const purchasedVideoIds = purchases.map(p => p.videoId);
      
      const allVideos = await storage.getAllVideos();
      const accessibleVideos = allVideos.filter(video => purchasedVideoIds.includes(video.id));
      
      res.json(accessibleVideos);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Video upload endpoint with file handling
  app.post("/api/videos/upload", (req, res) => {
    upload.single('video')(req, res, async (err) => {
      try {
        // Handle Multer errors
        if (err) {
          console.error("Multer upload error:", err);
          
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({ 
              success: false, 
              code: 'FILE_TOO_LARGE',
              message: "Die Video-Datei ist zu groß. Maximale Größe: 500 MB" 
            });
          }
          
          if (err.message === 'Nur Video-Dateien sind erlaubt!') {
            return res.status(400).json({ 
              success: false,
              code: 'INVALID_FILE_TYPE', 
              message: err.message 
            });
          }
          
          return res.status(500).json({ 
            success: false,
            code: 'UPLOAD_ERROR', 
            message: "Fehler beim Hochladen: " + err.message 
          });
        }

        if (!req.file) {
          return res.status(400).json({ 
            success: false,
            code: 'NO_FILE', 
            message: "Keine Video-Datei hochgeladen" 
          });
        }

        const { title, description, moduleNumber, price } = req.body;
        
        if (!title) {
          // Clean up uploaded file if validation fails
          const filePath = path.join(uploadDir, req.file.filename);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
          
          return res.status(400).json({ 
            success: false,
            code: 'MISSING_TITLE', 
            message: "Titel ist erforderlich" 
          });
        }

        const fileSize = Math.round(req.file.size / (1024 * 1024)) + " MB";
        
        const videoData = {
          title,
          description: description || "",
          filename: req.file.filename,
          fileSize,
          duration: "", // Will be filled later
          moduleNumber: moduleNumber || "",
          price: price || "",
        };

        const video = await storage.createVideo(videoData);
        res.json({ success: true, video });
      } catch (error: any) {
        console.error("Video upload error:", error);
        
        // Clean up uploaded file on database error
        if (req.file) {
          const filePath = path.join(uploadDir, req.file.filename);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        }
        
        // Handle specific error types
        if (error.code === 'ETIMEDOUT' || error.code === 'ECONNRESET') {
          return res.status(408).json({ 
            success: false,
            code: 'TIMEOUT', 
            message: "Upload-Timeout: Die Datei ist möglicherweise zu groß oder die Verbindung zu langsam" 
          });
        }
        
        if (error.code === 'ENOSPC') {
          return res.status(507).json({ 
            success: false,
            code: 'NO_SPACE', 
            message: "Nicht genügend Speicherplatz auf dem Server" 
          });
        }
        
        res.status(500).json({ 
          success: false,
          code: 'DATABASE_ERROR', 
          message: "Fehler beim Speichern des Videos in der Datenbank" 
        });
      }
    });
  });

  // Regular video endpoint for metadata only
  app.post("/api/videos", async (req, res) => {
    try {
      const validatedData = insertVideoSchema.parse(req.body);
      const video = await storage.createVideo(validatedData);
      res.json(video);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Invalid video data", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: "Internal server error" });
      }
    }
  });

  app.put("/api/videos/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertVideoSchema.partial().parse(req.body);
      const video = await storage.updateVideo(id, validatedData);
      res.json(video);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Invalid video data", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: "Internal server error" });
      }
    }
  });

  app.delete("/api/videos/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const video = await storage.getVideoById(id);
      
      if (video) {
        // Delete physical file
        const filePath = path.join(uploadDir, video.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
      
      const success = await storage.deleteVideo(id);
      if (success) {
        res.json({ success: true, message: "Video deleted successfully" });
      } else {
        res.status(404).json({ success: false, message: "Video not found" });
      }
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Registered Users management endpoints
  app.get("/api/registered-users", async (req, res) => {
    try {
      const users = await storage.getAllRegisteredUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.post("/api/registered-users", async (req, res) => {
    try {
      const validatedData = insertRegisteredUserSchema.parse(req.body);
      const user = await storage.createRegisteredUser(validatedData);
      res.json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Invalid user data", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: "Internal server error" });
      }
    }
  });

  app.put("/api/registered-users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertRegisteredUserSchema.partial().parse(req.body);
      const user = await storage.updateRegisteredUser(id, validatedData);
      res.json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Invalid user data", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: "Internal server error" });
      }
    }
  });

  app.delete("/api/registered-users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deactivateRegisteredUser(id);
      if (success) {
        res.json({ success: true, message: "User deactivated successfully" });
      } else {
        res.status(404).json({ success: false, message: "User not found" });
      }
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Customer management endpoints
  app.get("/api/customers", async (req, res) => {
    try {
      const customers = await storage.getAllCustomers();
      res.json(customers);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Purchase management endpoints
  app.get("/api/purchases", async (req, res) => {
    try {
      const purchases = await storage.getAllPurchases();
      res.json(purchases);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.get("/api/purchases/customer/:customerId", async (req, res) => {
    try {
      const customerId = parseInt(req.params.customerId);
      const purchases = await storage.getPurchasesByCustomerId(customerId);
      res.json(purchases);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.get("/api/purchases/video/:videoId", async (req, res) => {
    try {
      const videoId = parseInt(req.params.videoId);
      const purchases = await storage.getPurchasesByVideoId(videoId);
      res.json(purchases);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.post("/api/purchases", async (req, res) => {
    try {
      const result = insertPurchaseSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ success: false, message: "Invalid purchase data", errors: result.error.errors });
      }

      const purchase = await storage.createPurchase(result.data);
      res.json(purchase);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // PayPal routes
  app.get("/paypal/setup", async (req, res) => {
    await loadPaypalDefault(req, res);
  });

  app.post("/paypal/order", async (req, res) => {
    // Request body should contain: { intent, amount, currency }
    await createPaypalOrder(req, res);
  });

  app.post("/paypal/order/:orderID/capture", async (req, res) => {
    await capturePaypalOrder(req, res);
  });

  // Payment completion endpoint
  // Module management endpoints
  app.get("/api/modules", async (req, res) => {
    try {
      const modules = await storage.getAllModules();
      res.json(modules);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.get("/api/modules/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const module = await storage.getModuleById(id);
      if (!module) {
        return res.status(404).json({ success: false, message: "Module not found" });
      }
      res.json(module);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.post("/api/modules", async (req, res) => {
    try {
      const result = insertModuleSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ success: false, message: "Invalid module data", errors: result.error.errors });
      }

      const module = await storage.createModule(result.data);
      res.json(module);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.put("/api/modules/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const result = insertModuleSchema.partial().safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ success: false, message: "Invalid module data", errors: result.error.errors });
      }

      const module = await storage.updateModule(id, result.data);
      res.json(module);
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.delete("/api/modules/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteModule(id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: "Module not found" });
      }
      res.json({ success: true, message: "Module deleted successfully" });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.post("/api/payment/complete", async (req, res) => {
    try {
      const { email, name, company, orderID, videoId, amount } = req.body;
      
      if (!email || !name || !orderID) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
      }

      // Create or get customer record
      let customer;
      try {
        const existingCustomer = await storage.getCustomerByEmail(email);
        
        if (!existingCustomer) {
          customer = await storage.createCustomer({
            email,
            name,
            company: company || null,
            hasAccess: true,
            paymentId: orderID
          });
        } else {
          customer = await storage.updateCustomerAccess(existingCustomer.id, true);
        }

        // Create purchase record if videoId and amount are provided
        if (videoId && amount && customer) {
          await storage.createPurchase({
            customerId: customer.id,
            videoId: parseInt(videoId),
            purchasePrice: amount.toString(),
            paymentId: orderID
          });
        }
      } catch (customerError) {
        console.error("Failed to create/update customer or purchase:", customerError);
      }

      res.json({ success: true, message: "Payment processed successfully" });
    } catch (error) {
      console.error("Payment completion error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // ElevenLabs voice agent endpoint
  app.post("/api/elevenlabs/signed-url", getSignedUrl);

  // Serve uploaded videos
  app.use('/uploads', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    next();
  }, express.static(path.join(process.cwd(), 'uploads')));

  const httpServer = createServer(app);
  return httpServer;
}
