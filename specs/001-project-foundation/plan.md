# Implementation Plan: Manhwa Lens Foundation

**Branch**: `001-project-foundation` | **Date**: 2026-04-15 | **Spec**: [specs/001-project-foundation/spec.md](specs/001-project-foundation/spec.md)
**Input**: Feature specification for initializing the project monorepo and foundational structure.

## Summary
Establish the foundational monorepo structure using pnpm workspaces and Turborepo. Configure the development environment with TypeScript, Vitest, and linting/formatting tools. Provide minimal working skeletons for the extension (Vite/CRXJS), API (Fastify), and a shared package for contracts.

## Technical Context

**Language/Version**: TypeScript 5.0+ / Node.js 18+  
**Primary Dependencies**: pnpm workspaces, Turborepo, Fastify, Vitest, Vite, @crxjs/vite-plugin  
**Storage**: N/A for Phase 0  
**Testing**: Vitest  
**Target Platform**: Chrome Extension (MV3) / Node.js API  
**Project Type**: Monorepo (Extension + Web Service)  
**Performance Goals**: Fast local development (Hot Module Replacement) / Efficient task caching  
**Constraints**: All provider integrations must remain in the backend only.  
**Scale/Scope**: 2 applications, 1 shared package.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **MVP Check**: Does this plan focus only on the smallest working version? (Principle 1)
- [x] **Scope Check**: Does this plan strictly adhere to current phase boundaries? (Principle 2)
- [x] **Contract Check**: Are all new shared models and API endpoints defined in the shared package? (Principle 3)
- [x] **Security Check**: Are all provider integrations and secrets strictly backend-only? (Principle 5)
- [x] **Resilience Check**: Does the plan include explicit error visibility and retry strategies? (Principle 6)
- [x] **Integration Check**: Are external services (OCR/Translation/etc.) wrapped in replaceable interfaces? (Principle 9)

## Project Structure

### Documentation (this feature)

```text
specs/001-project-foundation/
├── spec.md              # Specification
├── plan.md              # This file
├── research.md          # Technology decisions and rationale
├── data-model.md        # Initial shared types and session structure
├── quickstart.md        # Setup and development instructions
├── contracts/           # API v1 contract definitions
└── tasks.md             # Implementation tasks
```

### Source Code (repository root)

```text
apps/
├── extension/           # Browser extension (Vite + CRXJS)
│   ├── src/
│   ├── public/
│   ├── manifest.json
│   └── package.json
└── api/                 # Fastify backend
    ├── src/
    └── package.json

packages/
└── shared/              # Shared types, constants, and utilities
    ├── src/
    └── package.json

turbo.json               # Turborepo configuration
package.json             # Root pnpm workspaces configuration
```

**Structure Decision**: Monorepo using pnpm workspaces and Turborepo for efficient management of interdependent packages.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A       |            |                                     |
