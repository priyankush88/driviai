# Overview

Drivi.AI is a vibrant, high-contrast multi-page website for an AI-powered IT solutions company founded by Ram Kamal Roy. The company specializes in helping small and medium businesses grow through innovative web design, billing software, inventory management, and AI consulting services. The website features Bengali client success stories, Ram Kamal Roy's professional profile with his photo, animated AI chip elements, and dramatically improved visual contrast for better accessibility and user engagement.

# User Preferences

Preferred communication style: Simple, everyday language.

## Recent Updates (January 2025)
- **Enhanced Visual Contrast**: Implemented high-contrast design with bold typography and vibrant colors
- **Logo Integration**: Added official Drivi.AI logo throughout the website
- **Bengali Testimonials**: Updated client success stories with authentic Bengali names and bilingual testimonials
- **AI Visual Elements**: Generated and integrated AI chip technology images with animated components
- **Founder Profile**: Added Ram Kamal Roy's professional photo and enhanced about section
- **Improved Accessibility**: Strengthened color contrast ratios and font weights for better readability
- **Service Images Upgrade**: Replaced all service images with bright, engaging custom-generated visuals for better user engagement
- **Chatbot Optimization**: Fixed input area visibility and implemented message limits to prevent UI overflow issues

# System Architecture

## Frontend Architecture
- **React SPA**: Built with React 18 using TypeScript for type safety
- **Routing**: Client-side routing implemented with Wouter for lightweight navigation
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom Drivi.AI brand colors and gradients
- **State Management**: TanStack Query for server state and React hooks for local state
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Express.js Server**: RESTful API with TypeScript for type consistency
- **Database Layer**: Drizzle ORM with PostgreSQL for data persistence
- **API Routes**: Modular route structure with centralized error handling
- **Development Tools**: Hot module replacement and error overlay for development

## Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema Management**: Centralized schema definitions with Zod validation
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL storage
- **User Schema**: Basic user authentication with username/password
- **Security**: Input validation using Zod schemas and sanitization

## Design System
- **Component Library**: Custom components extending shadcn/ui with enhanced contrast
- **Brand Identity**: High-contrast blue/orange color palette with vibrant gradients
- **Typography**: Inter font family with bold/black weights for maximum readability
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Animations**: Custom CSS animations for floating AI chip elements and transitions
- **Visual Elements**: Generated AI chip images, animated components, and glowing effects
- **Accessibility**: Enhanced color contrast ratios for better visibility and usability

# External Dependencies

## Core Technologies
- **@neondatabase/serverless**: PostgreSQL serverless database hosting
- **drizzle-orm**: Type-safe ORM for database operations
- **express**: Web application framework for Node.js
- **react**: Frontend UI library
- **@tanstack/react-query**: Server state management

## UI and Styling
- **@radix-ui/react-***: Accessible component primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library

## Development Tools
- **vite**: Build tool and development server
- **typescript**: Type checking and development experience
- **tsx**: TypeScript execution for development
- **@replit/vite-plugin-***: Replit-specific development plugins

## Form and Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation and TypeScript inference

## Additional Libraries
- **wouter**: Lightweight client-side router
- **date-fns**: Date manipulation utilities
- **embla-carousel-react**: Carousel/slider components
- **cmdk**: Command palette component