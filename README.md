# Manhwa Downloader Extension

A browser extension to translate manhwa/webtoon images in real-time.

## Project Structure

- `apps/extension`: Chrome Manifest V3 extension (React + Vite)
- `apps/api`: Fastify-based backend API
- `packages/shared`: Shared types, constants, and utilities

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start development:
   ```bash
   pnpm dev
   ```

3. Build all packages:
   ```bash
   pnpm build
   ```

## Documentation

- [Extension Documentation](./apps/extension/README.md)
- [API Documentation](./apps/api/README.md)
- [Shared Package Documentation](./packages/shared/README.md)
