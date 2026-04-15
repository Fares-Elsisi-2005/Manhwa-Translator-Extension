# Research: Project Foundation

## Monorepo Strategy
- **Decision**: pnpm Workspaces
- **Rationale**: pnpm is highly efficient with disk space and provides native workspace support. It is faster than npm/yarn for monorepo management.
- **Alternatives considered**: 
  - npm workspaces: Simpler but slower and less efficient with `node_modules`.
  - Yarn Berry (Plug'n'Play): Powerful but can have compatibility issues with some tools (like extension build processes).

## Task Orchestration
- **Decision**: Turborepo
- **Rationale**: Provides an extremely fast caching layer and clean pipeline definitions. Essential for managing builds and tests across multiple packages without redundant execution.
- **Alternatives considered**:
  - pnpm-only scripts: Harder to manage dependencies between tasks and lacks caching.
  - Nx: Very powerful but might be overkill for this MVP; Turborepo has a lower configuration overhead.

## Extension Build Tooling
- **Decision**: Vite with `@crxjs/vite-plugin`
- **Rationale**: Vite is extremely fast during development. `crxjs` simplifies Manifest V3 development by handling the complex asset bundling requirements for browser extensions.
- **Alternatives considered**: 
  - Webpack: Traditional choice but significantly slower and more complex to configure for MV3.

## Backend Framework
- **Decision**: Fastify
- **Rationale**: Lightweight, extremely fast, and has excellent TypeScript support. Perfect for the API-heavy chunked processing requirements of this project.
- **Alternatives considered**:
  - Express: Familiar but lacks native async/await optimization and modern TS ergonomics compared to Fastify.

## Testing Framework
- **Decision**: Vitest
- **Rationale**: Shares configuration with Vite, is extremely fast, and provides a unified testing experience for both the extension (frontend) and API (backend).
- **Alternatives considered**:
  - Jest: The industry standard, but requires more setup for TypeScript and is slower than Vitest in a Vite-based ecosystem.

## Shared Package Distribution
- **Decision**: Workspace Link (Local Dependency)
- **Rationale**: Allows immediate feedback when updating shared types or contracts. No need to build/publish during development.
- **Alternatives considered**: 
  - Git submodules: Overly complex for a single repository.
  - Local tarball installs: Manual and error-prone.
