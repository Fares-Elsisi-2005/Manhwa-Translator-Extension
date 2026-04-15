# Feature Specification: Manhwa Lens Foundation

**Feature Branch**: `001-project-foundation`
**Created**: 2026-04-14
**Status**: Draft
**Input**: User description: "Read PLAN.md and create a specification for the Phase 0 : Fundation"

## Clarifications

### Session 2026-04-14
- Q: Shared Package Strategy → A: Workspace link (local dependency)
- Q: API Port Strategy → A: Default port + ENV override
- Q: Testing Framework Strategy → A: Vitest
- Q: Monorepo Tooling → A: Turborepo (Fast, cached, pipelines)
- Q: Documentation Strategy → A: Root README + Package READMEs

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Monorepo Structure and Configuration (Priority: P1)

As a developer, I want a structured monorepo so that I can manage the extension, backend, and shared code in a single repository with consistent tooling and clear documentation.

**Why this priority**: Essential for all subsequent development phases.

**Independent Test**: Verify that the repository root contains `apps/extension`, `apps/api`, `packages/shared`, and a root `README.md` that links to all packages.

**Acceptance Scenarios**:

1. **Given** a new repository, **When** the monorepo structure is initialized, **Then** all three main directories exist.
2. **Given** the monorepo structure, **When** dependencies are installed at the root, **Then** they are correctly linked across packages.

---

### User Story 2 - Development Tooling Setup (Priority: P2)

As a developer, I want linting, formatting, and TypeScript configured across the project so that I can maintain high code quality and type safety from day one.

**Why this priority**: Ensures consistent standards across the team and prevents technical debt.

**Independent Test**: Run lint and type-check commands from the root and verify they pass (or report errors) for all packages using Turborepo.

**Acceptance Scenarios**:

1. **Given** the codebase, **When** a lint command is run, **Then** it applies the project's style rules to all packages.
2. **Given** the codebase, **When** TypeScript is compiled, **Then** it verifies types across extension, api, and shared.

---

### User Story 3 - Initial App Skeletons (Priority: P3)

As a developer, I want basic working versions of the extension and API so that I can verify the development environment is correctly set up.

**Why this priority**: Validates that the configuration is correct and that the apps can actually run.

**Independent Test**: Start the extension build and the API server and verify they both initialize without errors.

**Acceptance Scenarios**:

1. **Given** the extension package, **When** the build command is run, **Then** it produces a valid Manifest V3 output.
2. **Given** the API package, **When** the start command is run, **Then** the Fastify server starts and listens on the configured port.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a monorepo structure containing `apps/extension`, `apps/api`, and `packages/shared`.
- **FR-002**: System MUST configure TypeScript for all packages with shared base configurations.
- **FR-003**: System MUST provide a shared package for common types and contracts accessible by both extension and API via a Workspace link (local dependency).
- **FR-004**: System MUST initialize the extension with a build tool capable of producing a browser-compatible extension.
- **FR-005**: System MUST initialize the API with a web framework (Fastify) using a default port with environment override support.
- **FR-006**: System MUST configure automated linting, formatting, and a unified testing framework (Vitest) across the entire codebase.
- **FR-007**: System MUST support environment-based configuration for secrets and local settings.
- **FR-008**: System MUST provide a root `README.md` that serves as the entry point for the project, linking to package-specific documentation.

### Key Entities *(include if feature involves data)*

- **Shared Contract**: A set of type definitions and schemas that define the communication between the extension and the API.
- **Monorepo Workspace**: The unified management structure for all project packages managed by pnpm and Turborepo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The extension package produces a valid build artifact in under 30 seconds.
- **SC-002**: The API server starts up and responds to a health check in under 5 seconds.
- **SC-003**: Linting, formatting, and testing can be verified across all packages with a single Turborepo command.
- **SC-004**: Type safety is enforced across the extension-API boundary using the shared package.

## Assumptions

- The project will use standard modern JavaScript tooling (pnpm workspaces + Turborepo).
- Developers have Node.js and the chosen package manager installed.
- The initial focus is on Chrome for the extension.
- No actual business logic is implemented in this phase, only the structure.
