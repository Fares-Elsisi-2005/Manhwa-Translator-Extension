# Tasks: Project Foundation

**Input**: Design documents from `specs/001-project-foundation/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api-v1.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic monorepo structure

- [x] T001 Initialize pnpm workspace and create project structure in repository root
- [x] T002 Create root `package.json` with workspace configuration
- [x] T003 [P] Create `.gitignore` at repository root
- [x] T004 Create `apps/` and `packages/` directories

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core tooling and orchestration that MUST be complete before user stories begin

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Initialize Turborepo by creating `turbo.json` in repository root
- [x] T006 Configure base TypeScript configuration in `packages/shared/tsconfig.base.json`
- [x] T007 [P] Configure global linting (ESLint) and formatting (Prettier) at repository root
- [x] T008 [P] Initialize `packages/shared` with basic `package.json` and `tsconfig.json`
- [x] T009 [P] Initialize `apps/extension` with basic `package.json` and `tsconfig.json`
- [x] T010 [P] Initialize `apps/api` with basic `package.json` and `tsconfig.json`

**Checkpoint**: Foundation ready - monorepo structure and tooling are initialized

---

## Phase 3: User Story 1 - Monorepo Structure & Configuration (Priority: P1) 🎯 MVP

**Goal**: Complete, linked monorepo with root documentation

**Independent Test**: Run `pnpm install` and verify `packages/shared` is linked in `apps/api` and `apps/extension` node_modules. Verify root README.md exists.

### Implementation for User Story 1

- [x] T011 [US1] Create root `README.md` with project overview and package links
- [x] T012 [P] [US1] Create `apps/extension/README.md` with package-specific instructions
- [x] T013 [P] [US1] Create `apps/api/README.md` with package-specific instructions
- [x] T014 [P] [US1] Create `packages/shared/README.md` with package-specific instructions
- [x] T015 [US1] Define shared `SessionStatus` and `WordBox` types in `packages/shared/src/types.ts`
- [x] T016 [US1] Add `packages/shared` as a workspace dependency to `apps/api/package.json`
- [x] T017 [US1] Add `packages/shared` as a workspace dependency to `apps/extension/package.json`

**Checkpoint**: User Story 1 complete - monorepo is linked and documented

---

## Phase 4: User Story 2 - Development Tooling Setup (Priority: P2)

**Goal**: Unified linting, formatting, and testing across the codebase

**Independent Test**: Run `pnpm lint`, `pnpm format`, and `pnpm test` from the root and verify they execute for all packages.

### Implementation for User Story 2

- [x] T018 [US2] Configure Vitest in `vitest.config.ts` at the repository root (for workspace-wide testing)
- [x] T019 [P] [US2] Add `lint`, `format`, and `test` scripts to root `package.json` using Turborepo
- [x] T020 [P] [US2] Add `lint`, `format`, and `test` scripts to `packages/shared/package.json`
- [x] T021 [P] [US2] Add `lint`, `format`, and `test` scripts to `apps/api/package.json`
- [x] T022 [P] [US2] Add `lint`, `format`, and `test` scripts to `apps/extension/package.json`
- [x] T023 [US2] Create a sample test in `packages/shared/src/types.test.ts` to verify Vitest configuration

**Checkpoint**: User Story 2 complete - unified tooling is operational

---

## Phase 5: User Story 3 - Initial App Skeletons (Priority: P3)

**Goal**: Working build/runtime for extension and API

**Independent Test**: Build the extension and start the API server. Verify API responds at `http://localhost:3000/health`.

### Implementation for User Story 3

- [x] T024 [US3] Initialize `apps/extension` with Vite and `@crxjs/vite-plugin` in `apps/extension/vite.config.ts`
- [x] T025 [P] [US3] Create Manifest V3 skeleton in `apps/extension/manifest.json`
- [x] T026 [US3] Initialize `apps/api` with Fastify in `apps/api/src/index.ts`
- [x] T027 [US3] Implement health check endpoint in `apps/api/src/index.ts`
- [x] T028 [US3] Add `.env.example` and `.env` support in `apps/api` for port configuration
- [x] T029 [US3] Create `dev` script in root `package.json` to start both apps using Turborepo

**Checkpoint**: User Story 3 complete - application skeletons are functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and refinement

- [x] T030 [P] Final review of `quickstart.md` against actual implementation
- [x] T031 Run workspace-wide build, lint, and test to ensure zero errors
- [x] T032 Verify all `[NEEDS CLARIFICATION]` markers in `spec.md` are resolved (none expected)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)** → **Foundational (Phase 2)** → **User Stories (Phase 3+)**
- User Story 1 (P1) is the primary target for MVP foundation.
- User Stories 2 and 3 can proceed in parallel once User Story 1 is stable, though Story 3 benefits from Story 1's linking.

### Parallel Opportunities

- T003, T007, T008, T009, T010 can run in parallel.
- T012, T013, T014 can run in parallel.
- T019, T020, T021, T022 can run in parallel.
- T025 and T026 can run in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Setup and Foundational phases.
2. Complete User Story 1 (Monorepo linking and Shared types).
3. **STOP and VALIDATE**: Verify that the shared package is correctly linked and types are accessible.

### Incremental Delivery

1. Foundation ready (Phases 1 & 2).
2. Shared code capability (Phase 3).
3. Quality assurance capability (Phase 4).
4. Running applications capability (Phase 5).
