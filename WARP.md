# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Overview

This is a Next.js 15 project named "ads-anything" built with TypeScript and the App Router pattern. The project uses Turbopack for enhanced development and build performance, includes ESLint for code quality, and implements modern React 19 features. It follows a minimal starter template structure with Geist fonts and CSS modules for styling.

## Common Commands

### Development
- `npm run dev` - Start development server with Turbopack on http://localhost:3000
- `npm run build` - Build production application with Turbopack optimization
- `npm start` - Start production server (requires build first)
- `npm run lint` - Run ESLint to check code quality

### Package Management
- `npm install` - Install all dependencies
- `npm ci` - Clean install for production/CI environments

## Project Structure

```
ads-anything/
├── src/app/              # Next.js 15 App Router pages and layouts
│   ├── layout.tsx        # Root layout with font configuration
│   ├── page.tsx          # Homepage component
│   ├── globals.css       # Global styles with CSS variables
│   └── page.module.css   # Module-scoped homepage styles
├── public/               # Static assets (SVG icons)
├── next.config.ts        # Next.js configuration
├── tsconfig.json         # TypeScript configuration with path aliases
├── eslint.config.mjs     # Modern ESLint flat config
└── package.json          # Dependencies and scripts
```

## Architecture

### App Router Structure
- **Root Layout**: `src/app/layout.tsx` defines the HTML structure and loads Geist fonts
- **Pages**: Each route is defined by a `page.tsx` file in the corresponding app directory
- **Styling**: Uses CSS modules alongside global styles with CSS custom properties for theming

### TypeScript Configuration
- Path alias `@/*` maps to `./src/*` for clean imports
- Strict mode enabled with modern ES2017 target
- Next.js plugin integration for enhanced TypeScript support

### Styling System
- CSS custom properties for theming (light/dark mode support)
- CSS modules for component-scoped styles
- Geist Sans and Geist Mono fonts from Google Fonts
- Responsive design with mobile-first approach

## Key Configuration Details

### Next.js Configuration
- **Turbopack**: Enabled for both development and build processes for faster compilation
- **Minimal config**: Uses default Next.js 15 settings with room for customization

### ESLint Setup
- Extends `next/core-web-vitals` and `next/typescript` configurations
- Uses modern flat config format (eslint.config.mjs)
- Ignores build artifacts and generated files

### Development Features
- Hot reloading with Turbopack
- TypeScript strict mode for type safety
- Automatic font optimization with next/font
- Built-in dark mode support via CSS media queries

## Development Guidelines

### Adding New Pages
1. Create new directories under `src/app/` following the App Router convention
2. Add `page.tsx` for the route component
3. Include `layout.tsx` if route-specific layout is needed

### Styling New Components
1. Use CSS modules (`.module.css`) for component-specific styles
2. Leverage CSS custom properties defined in `globals.css`
3. Follow the existing responsive design patterns

### Font Management
- Geist fonts are pre-configured in the root layout
- To add new fonts, import them in `layout.tsx` and add CSS variables

## Current Implementation Status

### ✅ Completed Features
- **Database Integration**: PostgreSQL with Prisma ORM, fully migrated and seeded
- **Authentication System**: NextAuth.js with credentials provider and database adapter
- **API Routes**: RESTful endpoints for posts, ads, and user operations
- **Layout Components**: Main layout with navigation, sticky sidebar ads, and responsive design
- **Homepage**: Displays VIP posts section and normal posts section with proper styling
- **Post Detail Pages**: Individual post pages with full content display
- **Authentication Pages**: Sign-in and register pages with form validation
- **Create Post Page**: Rich text editor with TipTap, authentication guards, and form validation
- **Rich Text Editor**: Professional writing interface with formatting toolbar
- **Styled Components**: Complete styling system with responsive design
- **Real-time Data**: All components fetch data from database via API routes

### 🚧 Remaining Features
- **Admin Dashboard**: CRUD operations for ads, posts, and users management
- **Advanced Post Management**: Edit, delete, and upgrade post types
- **User Management**: Admin controls for user roles and permissions
- **User Registration**: Real user creation (currently demo only)

### 🔧 Current Architecture
- **Database**: PostgreSQL with Prisma ORM for data persistence
- **API Layer**: Next.js API routes handling all database operations
- **Authentication**: NextAuth.js with Prisma adapter and database sessions
- **Frontend**: Client-side components fetch data via API routes
- **Styling**: Styled-components with responsive design
- **Image Handling**: Next.js Image component with external domain support

### 🎯 Demo Accounts
- **Admin User**: Full access to admin features
  - Email: admin@example.com
  - Password: admin123
- **Regular User**: Can create and view posts
  - Email: user@example.com  
  - Password: user123

## Development Commands

### Start Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Run Linting
```bash
npm run lint
```

### Database Operations
```bash
# Run database migrations
npm run db:migrate

# Seed the database with sample data
npm run db:seed

# Open Prisma Studio (database GUI)
npm run db:studio

# Reset database (caution: deletes all data)
npm run db:reset
```

## Deployment

The project is optimized for Vercel deployment with Next.js 15's built-in features. The build process uses Turbopack for optimal performance. Environment variables should be configured in Vercel's dashboard or via `.env.local` for local development.

### Environment Variables Required
- `NEXTAUTH_URL`: Application URL (http://localhost:3000 for development)
- `NEXTAUTH_SECRET`: Secret key for NextAuth.js session encryption
