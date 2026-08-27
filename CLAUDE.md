# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite web application that serves as a tutorial starter project. It uses:
- **React 19** (latest version with modern features)
- **TypeScript 6.0** for type safety
- **Vite 8** for fast build tooling and HMR
- **ESLint** for code quality

## Project Structure

```
ai-coding-01/
├── src/
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Entry point
│   ├── App.css              # Application styles
│   ├── index.css            # Global styles
│   └── assets/              # Static assets (images/SVGs)
├── public/
├── tsconfig.app.json        # TypeScript config for app code
├── tsconfig.node.json       # TypeScript config for Vite config files
├── vite.config.ts           # Vite configuration
└── eslint.config.js         # ESLint configuration
```

## Common Commands

```bash
# Development server with hot reload
npm run dev

# Build for production (includes TypeScript compilation)
npm run build

# Run ESLint linter
npm run lint

# Preview production build locally
npm run preview
```

## Testing

This project doesn't currently include test utilities, but you can add testing tools like Jest or Vitest. Once configured:
- To run all tests: `npm test`
- To run a single test file: `npm test -- App.test.tsx`
- For Vitest specifically: `npx vitest`

## TypeScript Configuration

The project uses a **multi-root tsconfig setup** with `.jsonc` files (JSON with comments):
- `tsconfig.json` - Main config referencing other configs
- `tsconfig.app.json` - Config for application source code
- `tsconfig.node.json` - Config for build/tooling config files

## Architecture & Patterns

### Entry Flow
1. `main.tsx` creates a React root and renders `<App />` wrapped in `<StrictMode>`
2. `App.tsx` contains the main UI with a counter demo and navigation links to Vite/React docs

### Build Pipeline
- **Development**: Vite's HMR (Hot Module Replacement) provides instant feedback
- **Production**: TypeScript is compiled first (`tsc -b`), then Vite bundles for production

## Development Workflow Tips

1. **Hot Module Replacement**: Edit `src/App.tsx` or CSS files and save - changes reflect instantly without a manual reload
2. **TypeScript Errors**: Will appear in the terminal; they don't break the build but should be fixed before shipping
3. **ESLint**: Runs automatically on type-checking errors; fixes may require running `npm run lint -- --fix`

## Code Style & Best Practices

- Uses modern TypeScript (6.0) with strict typing
- React 19+ features like automatic batching are utilized
- Follows ESLint's recommended + React hooks config
- CSS is used for styling (check `src/App.css` and `src/index.css`)

## Assets

Static assets live in `src/assets/`:
- `hero.png` - Hero image
- `react.svg`, `vite.svg` - Framework logos

These are imported via ES module syntax in `App.tsx`.
