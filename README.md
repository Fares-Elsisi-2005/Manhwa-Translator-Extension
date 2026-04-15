# Manhwa Lens: Instant Translator

A browser extension to translate manhwa and webtoon images in real-time while you read.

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

## Packages

- [@manhwa-lens/extension](./apps/extension/README.md)
- [@manhwa-lens/api](./apps/api/README.md)
- [@manhwa-lens/shared](./packages/shared/README.md)
