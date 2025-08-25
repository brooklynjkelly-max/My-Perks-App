# Overview

StudentPerks is a web application that helps students, teachers, healthcare workers, and other professionals discover and redeem exclusive offers and discounts. The platform categorizes offers by type (software, education, entertainment, fitness, retail, food) and provides role-based filtering to show relevant deals to each user group.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with a simple Switch/Route pattern
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: TanStack Query for server state management and caching
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **API Design**: RESTful endpoints with JSON responses
- **Data Layer**: In-memory storage implementation with interface abstraction for future database integration
- **Middleware**: Custom logging middleware for API request tracking
- **Error Handling**: Centralized error handling with proper HTTP status codes

## Data Storage
- **Current**: In-memory storage using Map data structures for offers, categories, and user roles
- **Prepared for**: PostgreSQL with Drizzle ORM (schema defined but not yet connected)
- **Database Schema**: Structured tables for offers, categories, and user roles with proper relationships
- **Migration Strategy**: Drizzle Kit configured for schema migrations when database is connected

## Key Features
- **Role-Based Filtering**: Users can select their role (student, teacher, healthcare, fitness) to see relevant offers
- **Category Browsing**: Offers organized by categories (software, education, entertainment, fitness, retail, food)
- **Search and Filtering**: Text search with multiple filter options (category, role, offer type)
- **Offer Management**: Detailed offer information with redemption instructions and requirements
- **Responsive Design**: Mobile-first approach with adaptive layouts

## Component Architecture
- **Modular Components**: Reusable UI components following atomic design principles
- **Modal System**: Centralized modal management for offer details and role selection
- **Grid Layouts**: Responsive grid systems for categories and offers
- **State Lifting**: Parent components manage shared state and pass down handlers

# External Dependencies

## Core Technologies
- **React**: Frontend framework with hooks and context
- **Express.js**: Backend web framework
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the entire stack

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Headless UI component primitives
- **shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library

## Data and State Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Schema validation
- **Drizzle ORM**: Database ORM (configured for future use)

## Development Tools
- **Wouter**: Lightweight React router
- **PostCSS**: CSS processing with Autoprefixer
- **ESBuild**: Fast bundling for production builds

## Database Integration (Prepared)
- **Neon Database**: Serverless PostgreSQL provider
- **Drizzle Kit**: Database migration and schema management
- **Connection Pooling**: Ready for PostgreSQL connection via @neondatabase/serverless

## Development Environment
- **Replit Integration**: Custom plugins for development environment
- **Hot Module Replacement**: Vite-powered fast refresh during development
- **Error Overlay**: Runtime error display in development mode