# Quickstart: Project Foundation

## Prerequisites
- Node.js (v18+)
- pnpm (v8+)

## Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Initialize the monorepo structure (if not already present):
   ```bash
   pnpm build
   ```

## Development
To start all services in development mode:
```bash
pnpm dev
```
This will start:
- **API**: Running at `http://localhost:3000`
- **Extension**: Building in watch mode with Vite/CRXJS

## Testing
To run tests across all packages:
```bash
pnpm test
```

## Structure
- `apps/extension`: Chrome Manifest V3 extension
- `apps/api`: Fastify-based backend
- `packages/shared`: Shared types and contracts (linked via pnpm workspaces)
