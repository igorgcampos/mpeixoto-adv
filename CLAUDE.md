# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `pnpm dev` or `npm run dev`
- **Build for production**: `pnpm build` or `npm run build`
- **Lint code**: `pnpm lint` or `npm run lint`
- **Preview production build**: `pnpm preview` or `npm run preview`

## Package Manager

This project uses **pnpm** as the package manager (configured in package.json). Always use `pnpm` commands when installing dependencies or running scripts.

## Architecture Overview

This is a React 19 + Vite + TailwindCSS single-page application for a law firm website. Key architectural decisions:

### Tech Stack
- **React 19** with JSX (not TypeScript)
- **Vite** for build tooling and development server
- **TailwindCSS v4** with the new @tailwindcss/vite plugin for styling
- **shadcn/ui** component library with Radix UI primitives
- **Framer Motion** for animations
- **Lucide React** for icons

### Project Structure
- `src/main.jsx` - Application entry point
- `src/App.jsx` - Main application component containing the entire law firm website as a single component
- `src/components/ui/` - shadcn/ui components (extensive collection of pre-built components)
- `src/lib/utils.js` - Utility functions (mainly `cn` for className merging)
- `src/hooks/` - Custom React hooks
- `src/assets/` - Images and static assets

### Styling System
- Uses TailwindCSS v4 with the new inline theme configuration in `src/App.css`
- Custom CSS variables for light/dark theme support
- shadcn/ui design system with "new-york" style variant
- CSS-in-JS approach with Tailwind utility classes

### Component Architecture
- Single large component architecture in `App.jsx` (not componentized)
- Uses functional components with hooks
- Extensive use of motion components for animations
- Form handling with native HTML inputs (no form library integration yet)

### Path Aliases
Configured in `vite.config.js` and `components.json`:
- `@/` maps to `src/`
- `@/components` for components
- `@/lib` for utilities
- `@/hooks` for custom hooks

## Development Notes

- The application is currently a single-page law firm website with sections for services, about, testimonials, and contact
- All content is hardcoded in the main App component - no backend integration
- Uses modern React patterns with hooks for state management
- Responsive design with mobile-first approach
- Contact form is not functional - only UI implementation