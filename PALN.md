# Webtoon Translator Extension - Spec Kit MVP

## 0. System Workflow

### 0.1 High-Level Workflow
The system works as a browser-extension-driven processing pipeline.

1. The extension detects all episode images on the supported reading page.
2. The extension sends the images to the backend in small chunks.
3. The backend uploads those images to a temporary storage provider.
4. The storage provider returns image URLs or references to the backend.
5. The backend sends those image URLs to the OCR provider.
6. The OCR provider returns detected text and text positions for each image.
7. The backend cleans the OCR output and keeps the most useful words or short phrases.
8. The backend sends the cleaned words to the translation provider.
9. The translation provider returns the translated words.
10. The backend prepares the final structured result for the episode:
   - original word
   - translated word
   - text position in image
   - pronunciation data if available
11. The backend sends the final result to the extension.
12. The extension stores the final episode result locally in the browser.
13. When the user refreshes the page or revisits the same episode later, the extension checks local storage first and reuses the saved result instead of processing again when possible.
14. After successful processing, temporary images are removed from the storage provider.

### 0.2 Browser Cache Behavior
To avoid losing progress and final output after refresh or revisit:
- The extension must store processed episode results in browser local storage or IndexedDB.
- The cache key should be based on the episode URL and language pair.
- When the user opens an episode, the extension should first check whether a valid cached result already exists.
- If a cached result exists, the extension should render overlays immediately without calling the backend again.
- If no cached result exists, the extension should start the processing flow.

### 0.3 MVP Processing Principle
The full episode is prepared before reading begins. Images are uploaded and processed in small chunks to keep the system stable, but the user waits only once at the beginning. After completion, the result is saved locally in the browser for future visits.

## 1. Product Specification

### 1.1 Product Summary
Webtoon Translator is a browser extension that helps users learn language while reading image-based manhwa episodes. It detects text inside episode images, extracts useful words, translates them, and renders clickable overlays so the user can see translations without leaving the page.

### 1.2 MVP Goal
A user opens a supported Webtoon episode, waits once while the episode is prepared, then reads normally and clicks unknown words inside images to see instant translations.

### 1.3 MVP Scope
Included in MVP:
- One supported website: Webtoon
- One source language at first: English
- One target language at first: Arabic
- Audio pronunciation for translated vocabulary
- Episode image detection
- Batch upload and processing
- OCR extraction with coordinates
- Word cleanup and filtering
- Translation of words or short phrases
- Clickable overlays on top of episode images
- Temporary file cleanup after processing

Excluded from MVP:
- Authentication
- Database
- Saved vocabulary / playlists
- Landing page
- Payments
- Multi-site support
- Multi-language management UI
- Full sentence translation
- User profiles

### 1.4 Primary User Story
As a language learner reading manhwa,
I want to click unknown words directly inside the episode,
so that I can understand them instantly without breaking reading flow.

### 1.5 UX Principle
The extension prepares the whole episode before reading begins. Images are processed in small chunks so the system stays stable while the user waits only once at the beginning.

### 1.6 Functional Requirements

#### FR-1 Episode Detection
- The extension must run on supported Webtoon episode pages.
- The extension must detect all episode images in reading order.
- The extension must handle lazy-loaded images and wait until the full episode image list is known.

#### FR-2 Processing Session Start
- The extension must start processing when the user clicks a primary action such as Start Detection / Prepare Episode.
- The extension must create one processing session for the current episode.

#### FR-3 Chunked Upload
- The extension must send images to the backend in small chunks.
- Initial chunk size is 3 images per batch.
- The system must preserve image order across all chunks.

#### FR-4 Temporary Storage
- The backend must upload received images to a storage provider.
- The backend must keep only temporary references needed for OCR processing.

#### FR-5 OCR
- The backend must send stored image references to the OCR provider.
- The backend must receive extracted text and coordinates per image.

#### FR-6 Cleanup and Filtering
- The backend must remove obvious OCR noise.
- The backend must normalize extracted text.
- The backend must return useful clickable words or short phrases.

#### FR-7 Translation
- The backend must send filtered words to a translation provider.
- The backend must return structured results containing original text, translation, image reference, and coordinates.

#### FR-8 Local Result Persistence
- The extension must store the final processed episode result in the browser.
- The stored result must be reusable after page refresh.
- The stored result must be reusable when the user revisits the same episode later.
- The cache key must include episode identity and language pair.

#### FR-9 Episode Ready State
- The system must wait until all chunks are processed.
- The extension must receive one complete episode-ready payload before reading mode starts.

#### FR-10 Overlay Rendering
- The extension must render clickable overlay regions aligned with text positions.
- Clicking a region must show a popup with the original word and translation.

#### FR-11 Audio Pronunciation
- The system must provide audio pronunciation for the translated vocabulary items in the MVP.
- The extension must allow the user to play pronunciation audio from the result popup.

#### FR-12 Cleanup
- After processing completes or fails, temporary images must be deleted from storage.

### 1.7 Non-Functional Requirements
- Cached episode results should load faster than a full re-processing flow.
- Browser-stored results should survive page refresh and later revisit.
- Audio playback should be simple and responsive.

- The extension should support long episodes with many images.
- The backend should avoid loading the full episode into memory at once.
- The UI should always show clear progress during preparation.
- Errors should be visible and recoverable with retry.
- The design should allow future addition of auth, DB, and billing without large rewrites.

### 1.8 Success Metric
A user can open an episode, prepare it successfully, click a word inside an image, and see a useful translation without leaving the page.

---

## 2. Technical Plan

### 2.1 Recommended MVP Stack

#### Extension Frontend
- Browser target: Chrome first
- Standard: Manifest V3
- Language: TypeScript
- Build tool: Vite
- UI: React
- Styling: Tailwind CSS
- State: lightweight local state only

#### Backend
- Runtime: Node.js
- Framework: Fastify
- Language: TypeScript
- Validation: Zod
- HTTP client: native fetch
- Background orchestration for MVP: in-process job handling

#### Infrastructure
- Hosting: Google Cloud Run
- Storage: Cloudinary temporary uploads
- OCR: Google Cloud Vision OCR
- Translation: Google Cloud Translation for MVP
- Audio pronunciation: browser Text-to-Speech first for MVP, with optional provider-based TTS later
- Secrets/config: environment variables
- Logging: structured JSON logs

### 2.2 Why This Stack
- Chrome Manifest V3 is the current extension platform.
- Vite + React + TypeScript keeps the extension fast to build and maintain.
- Fastify is lightweight and fast for API-heavy MVP work.
- Cloud Run is simple for containerized backend deployment and scales without server management.
- Cloudinary is good for temporary media storage and upload workflows.
- Google Vision gives OCR output with text position data.
- Google Translation is a practical MVP choice because it is easy to integrate in the same cloud ecosystem as Vision and Cloud Run.
- Browser storage lets the extension persist processed episodes after refresh or revisit.
- Browser Text-to-Speech is the fastest MVP path for pronunciation because it removes the need for a separate audio-generation backend in version 1.

### 2.3 Browser Storage Choice
For MVP, use IndexedDB instead of only localStorage.

Why:
- Episode result payloads may become large.
- IndexedDB is better suited for structured cached data.
- It is more reliable for storing many words, coordinates, and metadata.

Recommended browser persistence:
- Primary: IndexedDB
- Small flags/settings: chrome.storage.local or localStorage if needed

### 2.4 Alternatives Considered
- Chrome Manifest V3 is the current extension platform.
- Vite + React + TypeScript keeps the extension fast to build and maintain.
- Fastify is lightweight and fast for API-heavy MVP work.
- Cloud Run is simple for containerized backend deployment and scales without server management.
- Cloudinary is good for temporary media storage and upload workflows.
- Google Vision gives OCR output with text position data.
- Google Translation is a practical MVP choice because it is easy to integrate in the same cloud ecosystem as Vision and Cloud Run.

### 2.5 Alternatives Considered
- Backend with Next.js API routes: possible, but less clean than a dedicated processing API.
- AWS stack: valid, but would add integration complexity for a solo MVP if OCR and translation are already on Google Cloud.
- DeepL for translation: strong quality, but Google Translation is simpler for initial stack alignment.
- Database now: intentionally excluded to keep MVP focused.

### 2.6 High-Level Architecture
1. Content script detects episode images.
2. Extension batches images and sends them to backend.
3. Backend uploads images to Cloudinary.
4. Backend sends temporary image references to Google Vision OCR.
5. Backend cleans OCR output and selects useful words.
6. Backend sends filtered words to translation provider.
7. Backend builds final overlay payload for all images.
8. Extension stores the final episode payload in IndexedDB.
9. Backend deletes temporary Cloudinary assets.
10. Extension receives final episode-ready data and renders overlays.
11. On refresh or revisit, the extension loads the cached episode payload first when available.

### 2.7 API Shape for MVP

#### POST /api/episodes/prepare
Creates a new processing session.

Request:
- episodeUrl
- sourceLanguage
- targetLanguage
- totalImages

Response:
- sessionId
- status

#### POST /api/episodes/:sessionId/chunks
Uploads one chunk of images.

Request:
- chunkIndex
- totalChunks
- images[]

Response:
- accepted
- chunkIndex

#### POST /api/episodes/:sessionId/complete
Signals that all chunks were sent and backend can finalize.

Response:
- status

#### GET /api/episodes/:sessionId/status
Returns progress.

Response:
- totalImages
- processedImages
- currentStage
- status

#### GET /api/episodes/:sessionId/result
Returns final episode payload.

Response:
- status
- images[]
  - imageIndex
  - imageWidth
  - imageHeight
  - words[]
    - text
    - translation
    - boundingBox

### 2.8 Data Contract for Overlay Rendering
Each detected word item should contain:
- imageIndex
- originalText
- translatedText
- x
- y
- width
- height
- confidence
- pronunciationText
- audioMode

Where:
- pronunciationText = the text used for speech playback
- audioMode = browser_tts for MVP

### 2.9 Processing Strategy
- The extension detects all episode images first.
- The extension checks IndexedDB for a cached result before starting backend processing.
- If no cache exists, images are sent in chunks of 3.
- Chunks are processed sequentially for MVP simplicity.
- The extension polls for status.
- Results are returned only when the full episode is ready.
- The extension stores the final result in IndexedDB.
- Future visits to the same episode should load from cache first.

### 2.10 Error Strategy
- If one chunk upload fails, the extension retries the chunk.
- If OCR fails for one image, mark that image as failed but keep session alive.
- If translation fails for one word batch, return partial image result if possible.
- If session timeout happens, show retry UI.
- If browser cache read fails, fall back to normal backend processing.
- If browser cache write fails, still render the result but show no persistence guarantee.
- Always attempt storage cleanup at the end.

### 2.11 Security Notes
- Do not expose OCR or translation API keys in the extension.
- All provider calls must happen in the backend.
- Restrict backend CORS to extension origin if possible.
- Validate file types and image sizes before processing.

---

## 3. Actual Implementation Plan

### Phase 0 — Project Foundation
Goal: create the codebase structure for extension and backend.

Tasks:
- Create monorepo structure:
  - apps/extension
  - apps/api
  - packages/shared
- Set up TypeScript across all packages
- Set up Vite for extension
- Set up React UI shell for popup/options if needed
- Set up Fastify backend
- Add shared types package for API contracts
- Add eslint + prettier
- Add .env handling

Acceptance criteria:
- Extension builds locally
- Backend starts locally
- Shared types compile in both apps

### Phase 1 — Extension Image Detection
Goal: detect all images on Webtoon episode pages.

Tasks:
- Add content script
- Identify supported Webtoon URL patterns
- Inspect DOM and detect episode image elements
- Capture image src, natural width/height, DOM position, order
- Handle lazy-loaded images and waiting logic
- Print final ordered image list in console

Acceptance criteria:
- Extension detects all episode images on test episode
- Output order matches reading order

### Phase 2 — Backend Session and Chunk Upload
Goal: establish processing session and upload images in chunks.

Tasks:
- Build /prepare endpoint
- Generate session IDs in memory
- Build /chunks endpoint
- Convert image URLs or blobs into backend-acceptable payloads
- Implement chunk upload from extension
- Add simple progress tracking in memory
- Build /complete and /status endpoints

Acceptance criteria:
- Extension can create a session
- Images upload in chunks of 3
- Status shows progress correctly

### Phase 3 — Temporary Storage
Goal: upload incoming images to Cloudinary and keep references.

Tasks:
- Create Cloudinary integration service
- Upload chunk images to temporary folder namespace
- Store returned public_id / secure_url in session memory
- Map uploaded assets to imageIndex
- Implement delete-by-public_id cleanup helper

Acceptance criteria:
- Every uploaded image gets a stored reference
- Temporary cleanup works on demand

### Phase 4 — OCR Integration
Goal: get OCR text and coordinates for each image.

Tasks:
- Create Google Vision service
- Send Cloudinary URLs to Vision OCR
- Parse response into normalized boxes
- Keep imageIndex mapping
- Save raw OCR result in memory for debugging

Acceptance criteria:
- OCR returns text and positions for test images
- Parsed output is attached to correct imageIndex

### Phase 5 — Text Cleanup and Selection
Goal: reduce OCR noise and prepare useful clickable items.

Tasks:
- Remove empty strings and punctuation-only results
- Normalize whitespace
- Remove exact duplicates within same image region
- Add minimum confidence threshold
- Optionally ignore very long OCR blocks
- Keep words and short phrases only

Acceptance criteria:
- Cleaned output is smaller and more useful than raw OCR
- False positives are visibly reduced on test episode

### Phase 6 — Translation Integration
Goal: translate filtered OCR output.

Tasks:
- Create Google Translation service
- Batch translate extracted text per image or chunk
- Preserve mapping from source text to imageIndex and coordinates
- Normalize final output format

Acceptance criteria:
- Filtered words return English translations
- Final payload is consistent and render-ready

### Phase 7 — Episode Finalization and Browser Persistence
Goal: wait until all chunks are processed, finalize result, and clean storage.

Tasks:
- Detect when all expected images are processed
- Merge all image results into final ordered payload
- Add pronunciation fields to final payload
- Mark session as ready
- Expose /result endpoint
- Save final payload in browser IndexedDB after retrieval
- Implement cache key by episode URL + language pair
- Delete Cloudinary temporary assets

Acceptance criteria:
- Full episode result returns only after all images are done
- Final payload is saved in browser storage
- Refreshing the page can restore the processed result from cache
- Temporary assets are deleted after completion

### Phase 8 — Overlay Rendering and Audio Playback
Goal: render clickable translations on episode images.

Tasks:
- Build overlay layer attached to episode image containers
- Convert OCR coordinates into DOM-relative coordinates
- Render clickable hotspots or transparent buttons
- Show popup card with source and translation
- Add audio play action in popup
- Use browser Text-to-Speech for pronunciation playback
- Add loading screen before ready state
- Add retry/failure UI

Acceptance criteria:
- User can prepare an episode, click a word, and see translation
- User can play pronunciation audio from the popup
- Overlay alignment remains correct on page scroll and resize

### Phase 9 — Stabilization
Goal: make the MVP usable for repeated testing.

Tasks:
- Add request timeouts
- Add retry policy for chunk upload
- Add retry policy for provider calls where safe
- Add structured logs for each session
- Add simple metrics: images processed, OCR failures, translation failures, total duration
- Test on multiple episodes

Acceptance criteria:
- MVP works on repeated manual runs with stable behavior
- Logs are sufficient to debug failures

---

## 4. Task Breakdown by Repository Structure

### apps/extension
- manifest.json
- content script
- overlay renderer
- progress UI
- API client
- Webtoon DOM parser
- IndexedDB cache module
- audio playback module

### apps/api
- Fastify server
- session manager
- chunk upload handlers
- Cloudinary service
- Google Vision service
- Translation service
- final result builder
- cleanup service

### packages/shared
- API request/response types
- word box types
- session status enums
- validation schemas shared where possible

---

## 5. Recommended MVP Decisions

### Keep for MVP
- Chrome only
- English to Arabic only
- One site only
- One-click word translation popup
- Audio pronunciation in popup
- Full episode preprocessing
- Browser-side cached episode results
- In-memory sessions only

### Delay until Post-MVP
- User accounts
- Vocabulary saving
- Billing
- Profiles
- Multi-language support
- Sentence-level AI explanations
- Analytics dashboard

---

## 6. Stack Decision Summary

### Recommended Final MVP Stack
- Extension: Chrome MV3 + TypeScript + Vite + React + Tailwind
- Backend: Node.js + Fastify + TypeScript + Zod
- Hosting: Google Cloud Run
- OCR: Google Cloud Vision
- Translation: Google Cloud Translation
- Pronunciation: browser Text-to-Speech
- Storage: Cloudinary
- Browser persistence: IndexedDB
- State for MVP: in-memory session store
- Shared contracts: monorepo shared package

### Why this is the best MVP stack
- Fast to build
- Easy to reason about
- Low DevOps overhead
- Good alignment between OCR, translation, and hosting
- Easy to replace parts later after validation

---

## 7. Definition of Done for MVP
The MVP is done when:
- A user opens a supported Webtoon episode
- The extension detects all images
- The episode is processed in chunks
- OCR and translation complete successfully
- The extension renders clickable word overlays
- The user can click a word and see its translation without leaving the page
- The user can play pronunciation audio for a word
- Refreshing or revisiting the same episode can restore the cached result
- Temporary images are cleaned up after processing

