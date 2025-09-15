# Overview

This is a Digital Gram Sabha application - a comprehensive village governance platform that enables transparent community management through digital tools. The system provides features for village meetings, government schemes, development projects, complaints management, public records, and contact directories. Built as a full-stack web application, it serves as a digital transformation solution for rural governance in India.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side is built with React and TypeScript, utilizing a modern component-based architecture:

- **UI Framework**: React with TypeScript for type safety and better development experience
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod for form validation and type-safe schemas
- **Build Tool**: Vite for fast development and optimized builds

The frontend follows a clean separation of concerns with dedicated folders for components, pages, hooks, and utilities. The application supports both authenticated and unauthenticated views, with a landing page for public access and protected routes for authenticated users.

## Backend Architecture

The server-side uses Express.js with TypeScript in a monorepo structure:

- **Web Framework**: Express.js with middleware for JSON parsing, CORS, and request logging
- **Authentication**: OpenID Connect (OIDC) integration with Replit's authentication system using Passport.js
- **Session Management**: Express sessions with PostgreSQL storage for persistent login state
- **API Design**: RESTful endpoints with consistent error handling and response formatting
- **File Uploads**: Multer middleware for handling document and image uploads with validation
- **Development Tools**: Replit-specific plugins for development environment integration

The backend is structured with separate modules for database operations, authentication, routing, and static file serving. All API routes are prefixed with `/api` and include proper error handling and logging.

## Data Storage Solutions

**Database**: PostgreSQL with Drizzle ORM for type-safe database operations:

- **Schema Definition**: Centralized schema definitions in the shared folder using Drizzle's PostgreSQL dialect
- **Migrations**: Database migrations managed through Drizzle Kit
- **Connection**: Neon serverless PostgreSQL with connection pooling
- **Type Safety**: Full TypeScript integration with generated types from database schema

**Database Design**:
- User management tables for authentication (users, sessions)
- Village governance entities (meetings, schemes, projects, complaints)
- Document management (records with file attachments)
- Contact directory and notification systems
- Financial tracking for funds and budgets

## Authentication and Authorization

**Authentication System**:
- OpenID Connect integration with Replit's identity provider
- Passport.js strategy for handling OIDC flow
- Session-based authentication with secure HTTP-only cookies
- Automatic user provisioning and profile synchronization

**Authorization Patterns**:
- Role-based access control (user, admin, sarpanch roles)
- Route-level protection with authentication middleware
- Frontend route guards based on authentication state
- Public access for landing page and basic village information

**Session Security**:
- PostgreSQL session storage for scalability
- Secure cookie configuration with proper domain and security flags
- Configurable session TTL (1 week default)
- CSRF protection through same-site cookie policies

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with WebSocket connections for serverless compatibility
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support
- **Connection Pooling**: Built-in connection management for optimal performance

## Authentication Services
- **Replit OIDC**: OpenID Connect provider for user authentication
- **Passport.js**: Authentication middleware with OIDC strategy support
- **Express Sessions**: Session management with PostgreSQL persistence

## UI and Styling Libraries
- **Radix UI**: Accessible, unstyled UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **shadcn/ui**: Pre-built component library with design system integration
- **Lucide React**: Icon library with comprehensive icon set

## Development and Build Tools
- **Vite**: Fast build tool with TypeScript support and HMR
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking and enhanced developer experience
- **Replit Plugins**: Development environment integration for cartographer and dev banner

## File Handling
- **Multer**: Multipart form data handling for file uploads
- **File Validation**: Type and size restrictions for uploaded documents and images
- **Storage**: Local file system storage with configurable upload directory

## Data Fetching and Validation
- **TanStack Query**: Powerful data synchronization and caching for React
- **Zod**: TypeScript-first schema validation for forms and API data
- **React Hook Form**: Performant forms with easy validation integration