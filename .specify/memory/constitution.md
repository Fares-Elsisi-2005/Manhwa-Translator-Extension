<!--
Sync Impact Report
- Version change: Initial -> 1.0.0
- List of modified principles:
    1. [PRINCIPLE_1_NAME] -> MVP-first delivery
    2. [PRINCIPLE_2_NAME] -> Clear phase boundaries
    3. [PRINCIPLE_3_NAME] -> Type safety and shared contracts
    4. [PRINCIPLE_4_NAME] -> Testable acceptance criteria
    5. [PRINCIPLE_5_NAME] -> Extension-backend separation
    6. [PRINCIPLE_6_NAME] -> Resilience and recoverability
    7. [PRINCIPLE_7_NAME] -> User experience consistency
    8. [PRINCIPLE_8_NAME] -> Performance-conscious implementation
    9. [PRINCIPLE_9_NAME] -> Replaceable integrations
    10. [PRINCIPLE_10_NAME] -> Keep the codebase maintainable
- Added sections: Core Principles, Governance
- Removed sections: [SECTION_2_NAME], [SECTION_3_NAME] (merged into principles or governance)
- Templates requiring updates:
    - ✅ updated: .specify/templates/plan-template.md (Added Constitution Check gates)
    - ✅ updated: .specify/templates/spec-template.md (Generic alignment verified)
    - ✅ updated: .specify/templates/tasks-template.md (Generic alignment verified)
- Follow-up TODOs: None
-->

# Webtoon Translator Extension Constitution

## Core Principles

### 1. MVP-first delivery
Build the smallest working version first. Prefer simple solutions over scalable abstractions unless a decision would block future phases.

### 2. Clear phase boundaries
Each phase must implement only its approved scope. Do not add features from later phases unless required by the current phase.

### 3. Type safety and shared contracts
All API requests, responses, and shared domain models must be typed and validated. Shared contracts must live in the shared package.

### 4. Testable acceptance criteria
Every phase must define concrete acceptance criteria that can be verified locally.

### 5. Extension-backend separation
Secrets, OCR providers, translation providers, and external service credentials must never be exposed in the browser extension. Provider calls must happen in the backend only.

### 6. Resilience and recoverability
Failures must be visible to the user. Retries should be explicit and bounded. Partial failure handling is preferred over full silent failure.

### 7. User experience consistency
The extension should keep reading flow simple: one preparation step, clear progress, clear ready state, clear retry state.

### 8. Performance-conscious implementation
Do not load full episode processing data into memory when avoidable. Prefer chunked workflows and browser caching where practical.

### 9. Replaceable integrations
External services such as OCR, translation, storage, and TTS must be wrapped behind small service interfaces so they can be replaced later.

### 10. Keep the codebase maintainable
Use consistent project structure, small modules, readable naming, and minimal dependencies. Avoid premature complexity.

## Governance
When requirements conflict, prioritize in this order:
1. Security of secrets and provider access
2. Correctness of shared contracts
3. MVP simplicity
4. User experience clarity
5. Performance optimization

Amendments to this constitution require a version bump and updates to all dependent templates in `.specify/templates`.

**Version**: 1.0.0 | **Ratified**: 2026-04-14 | **Last Amended**: 2026-04-14
