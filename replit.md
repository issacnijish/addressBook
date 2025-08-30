# Address Book Application

## Overview

This is a full-stack contact management application built with React and Express. The application allows users to create, read, update, and delete contacts with features like search, categorization, and favorites. It uses a modern tech stack with TypeScript, Tailwind CSS for styling, and shadcn/ui components for a polished user interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Form Handling**: React Hook Form with Zod for validation

The frontend follows a component-based architecture with clear separation between UI components, pages, and business logic. Components are organized into reusable UI elements and feature-specific components.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with CORS enabled for cross-origin requests
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request logging and performance monitoring
- **Development Integration**: Vite middleware integration for hot reloading in development

The backend uses a layered architecture with route handlers, storage abstraction, and middleware for cross-cutting concerns.

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing
- **Storage Abstraction**: Interface-based storage layer allowing easy switching between implementations

The storage layer uses the repository pattern with a clean interface that can be implemented for different storage backends.

### Data Model
The application manages two main entities:
- **Contacts**: Core contact information including name, email, phone, address, profile picture, category, and favorite status
- **Users**: Basic user authentication structure (schema defined but not fully implemented)

### Authentication and Authorization
The application has user schema defined but authentication is not currently implemented. The groundwork is laid for future authentication features with user management routes and storage methods.

### Development and Build Configuration
- **TypeScript Configuration**: Strict type checking with path mapping for clean imports
- **Build Process**: Vite for frontend bundling and esbuild for backend compilation
- **Development Workflow**: Hot reloading with Vite integration and automatic server restart
- **Code Quality**: ESNext modules with strict TypeScript configuration

## External Dependencies

### UI and Styling
- **shadcn/ui**: Complete component library with Radix UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: For component variant management

### Database and ORM
- **Drizzle ORM**: Type-safe SQL toolkit for PostgreSQL
- **@neondatabase/serverless**: PostgreSQL driver optimized for serverless environments
- **Drizzle Zod**: Integration between Drizzle and Zod for schema validation

### State Management and Data Fetching
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation for forms and API data

### Development and Build Tools
- **Vite**: Fast build tool with HMR and optimized production builds
- **TypeScript**: Static type checking and enhanced developer experience
- **esbuild**: Fast JavaScript bundler for server-side code
- **Replit Integration**: Custom plugins for Replit development environment

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional CSS class composition
- **nanoid**: Unique ID generation for development features

The application is designed to be deployed on Replit with PostgreSQL database integration, but can be easily adapted for other hosting environments due to its modular architecture.