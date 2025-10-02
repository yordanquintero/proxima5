# Overview

This is a full-stack gift card checker application built with React (frontend) and Express.js (backend). The application allows users to check gift card balances by entering card details including card type, number, separate expiry month and year fields, and security code. It features a modern UI with comprehensive information sections about different gift card types, FAQ, security guidelines, privacy policy, and terms & conditions that comply with Google Ads policies.

# User Preferences

Preferred communication style: Simple, everyday language.
Form preferences: Separate month and year fields for expiry date input.
Card type preferences: Use specific gift card provider names (Joker Card, MyPrepaidCenter, GiftCardMall, PerfectGiftCA, CardBalanceAU, BalanceNow, PerfectGift, VanillaGift, VanillaPrepaid, Walmart, Amex, Omni).
Color preferences: Use blue color for selections instead of purple/violet.

# System Architecture

## Frontend Architecture
- **React + TypeScript**: Main frontend framework with TypeScript for type safety
- **Vite**: Build tool and development server for fast development and optimized builds
- **Wouter**: Lightweight routing library for client-side navigation
- **TanStack Query**: State management and data fetching with caching, error handling, and loading states
- **React Hook Form + Zod**: Form handling with robust client-side validation using Zod schemas
- **Tailwind CSS**: Utility-first CSS framework for styling
- **shadcn/ui**: Pre-built component library using Radix UI primitives with consistent design system
- **Lucide React**: Icon library for UI elements

## Backend Architecture
- **Express.js**: Node.js web framework handling API routes and middleware
- **TypeScript**: Type-safe server-side development
- **Modular Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Request Validation**: Server-side validation using shared Zod schemas
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Logging**: Custom request/response logging for API endpoints

## Data Storage
- **PostgreSQL Ready**: Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- **Memory Storage**: Current implementation uses in-memory storage for development/testing
- **Migration System**: Drizzle Kit for database schema migrations and management

## Authentication & Validation
- **Shared Schema Validation**: Zod schemas shared between client and server for consistent validation
- **Client-side Validation**: Real-time form validation with user-friendly error messages
- **Server-side Validation**: API endpoint validation with detailed error responses
- **Type Safety**: End-to-end TypeScript ensuring type consistency across the full stack

## Development Environment
- **Monorepo Structure**: Client, server, and shared code organized in a single repository
- **Hot Module Replacement**: Vite development server with fast refresh for React components
- **Development Middleware**: Custom Vite integration for seamless full-stack development
- **Path Aliases**: Configured import aliases for cleaner import statements

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL database service
- **Drizzle ORM**: Type-safe database toolkit with query builder
- **Drizzle Kit**: Database migration and schema management tools

## UI & Styling
- **Radix UI**: Headless UI components for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **Lucide React**: Feather-inspired icon library

## Development & Build Tools
- **Vite**: Frontend build tool with development server
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

## Data Fetching & State Management
- **TanStack React Query**: Server state management with caching and synchronization
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: Runtime type validation and schema parsing

## Utilities
- **date-fns**: Modern JavaScript date utility library
- **clsx + tailwind-merge**: Conditional CSS class utilities
- **nanoid**: Unique string ID generator