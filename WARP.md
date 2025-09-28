# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a **React Router v7** application called "myths-of-tomorrow" built with:
- **React Router v7** (with SSR enabled by default)
- **TypeScript** (strict mode enabled)
- **Vite** for bundling and development server
- **TailwindCSS v4** for styling
- **pnpm** for package management

## Architecture

### High-Level Structure
```
app/
├── root.tsx           # Root layout component with error boundary
├── routes.ts          # Route configuration (file-based routing)
├── routes/            # Route components
│   └── home.tsx       # Index route
├── welcome/           # Welcome page components and assets
└── app.css            # Global styles
```

### Key Architectural Patterns

**File-Based Routing**: Routes are defined in `app/routes.ts` and map to components in `app/routes/`. The current setup uses a simple index route pointing to `routes/home.tsx`.

**Server-Side Rendering**: SSR is enabled by default in `react-router.config.ts`. The app supports both SSR and SPA modes.

**Type Generation**: React Router v7 generates TypeScript types automatically via `react-router typegen`. Route-specific types are available in `+types/` directories.

**Path Aliases**: The `~/` alias maps to `./app/*` as configured in `tsconfig.json`.

**Layout System**: The `Layout` component in `root.tsx` provides the HTML shell, while `App` renders the route outlet.

**Error Handling**: Global error boundary in `root.tsx` handles both development and production error states with different levels of detail.

## Development Commands

### Core Development
```bash
# Start development server with HMR (localhost:5173)
npm run dev

# Build for production
npm run build

# Start production server (serves build/server/index.js)
npm run start

# Type checking and type generation
npm run typecheck
```

### Development Workflow
```bash
# Install dependencies (uses pnpm-lock.yaml)
npm install

# Type generation only (creates .react-router/types/)
npx react-router typegen

# Clean and reinstall dependencies
rm -rf node_modules pnpm-lock.yaml && npm install
```

### Docker Development
```bash
# Build Docker image
docker build -t myths-of-tomorrow .

# Run containerized app (localhost:3000)
docker run -p 3000:3000 myths-of-tomorrow
```

## Key Configuration Files

- **`react-router.config.ts`**: React Router configuration (SSR settings)
- **`vite.config.ts`**: Vite bundler configuration with TailwindCSS and path resolution
- **`tsconfig.json`**: TypeScript configuration with strict mode and path aliases
- **`app/routes.ts`**: Route definitions (file-based routing configuration)

## Development Notes

**Route Creation**: Add new routes by creating files in `app/routes/` and updating `app/routes.ts`. Use the `Route.MetaArgs` type for meta functions.

**Type Safety**: Route-specific types are auto-generated in `+types/` directories. Always import `Route` types from these generated files.

**Styling**: TailwindCSS v4 is configured via Vite plugin. Global styles are in `app/app.css`.

**Asset Handling**: Static assets go in `public/` directory. Component-specific assets (like SVGs) can be co-located with components.

**Environment Detection**: Use `import.meta.env.DEV` for development-specific code (not `process.env.NODE_ENV`).

## Build Output Structure
```
build/
├── client/    # Static assets and client-side code
└── server/    # Server-side rendering code (index.js entry point)
```

The build output is production-ready and can be deployed to any Node.js hosting platform or containerized with the included Dockerfile.