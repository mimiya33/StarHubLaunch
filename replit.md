# Project Overview

## Overview

This is a full-stack React application for "StartHub," a marketing agency focused on AI-driven solutions for startups. The application features a modern, dark-themed landing page with interactive sections including hero content, services, portfolio, testimonials, and a contact form. The backend provides API endpoints for handling contact form submissions with data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite Build System**: Fast development server and optimized production builds
- **Routing**: Client-side routing using Wouter library for lightweight navigation
- **State Management**: React Query (TanStack Query) for server state management and API caching
- **UI Framework**: Radix UI primitives with shadcn/ui components for consistent design system
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Express.js Server**: RESTful API server with middleware for JSON parsing and request logging
- **Storage Layer**: Abstracted storage interface with in-memory implementation (MemStorage)
- **API Routes**: Dedicated routes for contact form submission and retrieval
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Development Integration**: Vite middleware integration for seamless development experience

### Component Architecture
- **Modular Components**: Section-based components (Hero, Services, Portfolio, etc.)
- **Reusable UI Components**: Comprehensive UI component library with consistent styling
- **Custom Hooks**: Utility hooks for intersection observer, counter animations, and mobile detection
- **Form Components**: Modal-based contact form with validation and submission handling

### Data Models and Validation
- **Schema Definition**: Shared TypeScript schemas using Drizzle ORM table definitions
- **Validation**: Zod schemas for runtime validation of form inputs and API requests
- **Type Safety**: End-to-end type safety from database schema to frontend components

### Styling and Design System
- **Design Tokens**: CSS custom properties for colors, spacing, typography, and shadows
- **Dark Theme**: Consistent dark color scheme with accent colors (primary blue, accent orange)
- **Typography**: Multiple font families (Inter, Playfair Display) for different content types
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Animations**: Custom CSS animations for floating elements and scroll-triggered effects

## External Dependencies

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **@neondatabase/serverless**: PostgreSQL driver for serverless environments
- **Database Configuration**: Uses DATABASE_URL environment variable for connection

### UI and Design
- **Radix UI**: Comprehensive set of accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Lucide React**: Icon library for consistent iconography

### Development and Build Tools
- **Vite**: Modern build tool with hot module replacement and optimized bundling
- **TypeScript**: Static type checking for enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing pipeline with Autoprefixer

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### State Management and Data Fetching
- **TanStack React Query**: Powerful data synchronization for server state
- **Date-fns**: Modern date utility library for date formatting and manipulation

### Development Experience
- **@replit/vite-plugin-runtime-error-modal**: Enhanced error reporting in development
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment