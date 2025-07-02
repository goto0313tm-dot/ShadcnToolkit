# WIGCUT Customer Review System

## Overview

This is a full-stack web application for displaying customer reviews and ratings for WIGCUT services. The application features a modern React frontend with Shadcn/ui components and an Express.js backend with PostgreSQL database integration. The system allows for both public review display and administrative functions for uploading review data via Excel files.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom theme configuration
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM
- **File Processing**: Multer for Excel file uploads, XLSX for parsing
- **Development**: tsx for TypeScript execution

### Data Storage
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema**: Three main tables - users, admin_settings, and reviews
- **Migrations**: Handled through Drizzle Kit

## Key Components

### Review System
- **Star Rating Component**: Custom 5-star rating display with half-star support
- **Review Item**: Individual review display with 8 rating categories
- **Review List**: Aggregated view with overall averages and individual reviews
- **Rating Categories**: Overall, estimate response, communication, smoothness, price, quality, packaging, and repeat possibility

### Admin System
- **Authentication**: Password-based login with security question recovery
- **File Upload**: Excel file processing for bulk review data import
- **Security**: Environment-based password configuration

### UI Components
- Comprehensive Shadcn/ui component library
- Responsive design with mobile optimization
- Professional theme with customizable appearance
- Japanese language support with proper fonts

## Data Flow

1. **Public Access**: Users visit the root path to view aggregated reviews and individual review items
2. **Admin Access**: Administrators access `/admin` for authentication and data management
3. **File Processing**: Excel files are uploaded, parsed, and stored in the database
4. **Data Retrieval**: Review data is fetched via REST API and displayed with real-time aggregation

## External Dependencies

### Frontend Dependencies
- React ecosystem (React, React DOM, React Hook Form)
- Radix UI components for accessible UI primitives
- TanStack Query for data fetching and caching
- Date-fns for date manipulation
- Embla Carousel for carousel functionality

### Backend Dependencies
- Express.js for server framework
- Drizzle ORM with PostgreSQL adapter
- Multer for file upload handling
- XLSX for Excel file processing
- Zod for schema validation through drizzle-zod

### Development Dependencies
- Vite for build tooling
- TypeScript for type safety
- Tailwind CSS for styling
- ESBuild for server bundling

## Deployment Strategy

### Development
- Frontend: Vite dev server with HMR
- Backend: tsx for TypeScript execution
- Database: PostgreSQL connection via DATABASE_URL environment variable

### Production
- Frontend: Static build served from Express server
- Backend: ESBuild bundled server with external packages
- Database: Production PostgreSQL instance
- Environment: NODE_ENV=production with proper environment variables

### Build Process
1. Frontend builds to `dist/public` directory
2. Backend bundles to `dist/index.js` with ESM format
3. Static assets served from Express in production
4. Database migrations applied via `drizzle-kit push`

## User Preferences

Preferred communication style: Simple, everyday language.

## Changelog

Changelog:
- July 02, 2025. Initial setup