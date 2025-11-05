# Enterprise Architecture Course Platform

## Overview

This is a full-stack web application for micayu.ai, showcasing Dennis Suhari's Enterprise Architecture expertise through an online course and published book. The platform features a modern React frontend, Express.js backend, PostgreSQL database with Drizzle ORM, and integrates PayPal for course payments, ElevenLabs Voice Agent for conversational AI support, and SendGrid for email communications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion for smooth UI animations
- **Internationalization**: Custom language context supporting German, English, and simplified German

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design
- **File Uploads**: Multer for handling video file uploads (up to 500MB)
- **Session Management**: Basic session handling for admin authentication
- **Error Handling**: Centralized error middleware

### Database Schema
- **Database**: PostgreSQL (configured for Neon serverless)
- **ORM**: Drizzle with connection pooling
- **Tables**:
  - `users`: Admin users with username/password authentication
  - `registered_users`: Course participants and leads
  - `contact_submissions`: Contact form inquiries
  - `customers`: Paying customers with access control
  - `videos`: Course content with metadata and difficulty levels
  - `purchases`: Purchase records linking customers to videos
  - `modules`: Course module structure and ordering

## Key Components

### Authentication System
- **Admin Authentication**: Username/password login for admin panel access
- **Customer Authentication**: Email-based access for course content
- **Test Access**: Demo login functionality for course preview

### Course Management
- **Video Upload**: Admin interface for uploading and managing course videos
- **Module Organization**: Structured course content with difficulty indicators
- **Access Control**: Purchase-based access to specific video content

### Payment Integration
- **PayPal SDK**: Server-side PayPal integration for course purchases
- **Order Management**: Create and capture PayPal orders
- **Purchase Tracking**: Link payments to customer access rights

### Email System
- **SendGrid Integration**: Automated email notifications for course enrollments
- **Contact Forms**: Lead capture and inquiry management

### File Management
- **Video Storage**: Local file system storage for uploaded videos
- **Static Serving**: Express static middleware for video delivery
- **Upload Validation**: File type and size restrictions

## Data Flow

1. **Course Enrollment**: Contact form → Database → SendGrid email → Admin notification
2. **Payment Processing**: PayPal order creation → Payment capture → Database update → Access granted
3. **Content Delivery**: Authentication check → Database query → Video stream/download
4. **Admin Management**: Login → Dashboard → CRUD operations on all entities

## External Dependencies

### Payment Processing
- **PayPal Server SDK**: Handles payment order creation and capture
- **Environment**: Supports both sandbox and production environments

### Email Services
- **SendGrid**: Transactional email delivery
- **Configuration**: API key-based authentication

### Database
- **Neon PostgreSQL**: Serverless PostgreSQL database
- **Connection**: WebSocket-enabled connection pooling

### Cloud Services
- **Replit**: Development and deployment platform
- **File Storage**: Local filesystem (can be extended to cloud storage)

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite development server with Express backend
- **Type Checking**: TypeScript compilation with strict mode
- **Database Migrations**: Drizzle Kit for schema management

### Production Build
- **Frontend**: Vite build with code splitting and optimization
- **Backend**: ESBuild compilation for Node.js deployment
- **Static Assets**: Compiled to `dist/public` directory
- **Server Bundle**: Single-file Express application

### Environment Configuration
- **Database URL**: Required for Drizzle database connection
- **PayPal Credentials**: Client ID and secret for payment processing
- **SendGrid API Key**: Required for email functionality
- **Node Environment**: Controls production vs development behavior

### File Structure
```
├── client/           # React frontend application
├── server/           # Express.js backend
├── shared/           # Shared TypeScript types and schemas
├── uploads/          # Video file storage directory
├── dist/             # Production build output
└── migrations/       # Database migration files
```

The application follows a monorepo structure with clear separation between frontend, backend, and shared code, enabling efficient development and deployment workflows.