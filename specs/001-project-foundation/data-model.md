# Data Model: Project Foundation

## Overview
This phase defines the foundational types and shared contracts that enable communication between the extension and the API.

## Entities (Shared types in `packages/shared`)

### Session Status
Represents the current lifecycle state of an episode processing session.

| Field | Type | Description |
|-------|------|-------------|
| status | `string` | One of: `PREPARING`, `UPLOADING`, `PROCESSING`, `COMPLETED`, `FAILED` |
| progress | `number` | Percentage of images processed (0-100) |
| totalImages | `number` | Total number of images in the episode |
| processedImages | `number` | Count of images successfully processed |

### Word Box
Represents a single OCR-detected and translated word item.

| Field | Type | Description |
|-------|------|-------------|
| imageIndex | `number` | Index of the image in the episode sequence |
| originalText | `string` | The text extracted via OCR |
| translatedText | `string` | The Arabic translation of the word |
| x | `number` | X-coordinate of the word box (normalized/relative) |
| y | `number` | Y-coordinate of the word box (normalized/relative) |
| width | `number` | Width of the word box |
| height | `number` | Height of the word box |
| confidence | `number` | OCR detection confidence (0-1) |
| pronunciationText | `string` | Text for audio playback |
| audioMode | `string` | For MVP: `browser_tts` |

### Episode Payload
The final structured result stored in the browser and returned by the API.

| Field | Type | Description |
|-------|------|-------------|
| sessionId | `string` | Unique identifier for the processing session |
| episodeUrl | `string` | URL of the episode page |
| languagePair | `string` | e.g., `en-ar` |
| images | `ImageResult[]` | Array of results per image |

### Image Result
Contains word boxes for a single image.

| Field | Type | Description |
|-------|------|-------------|
| imageIndex | `number` | Index of the image |
| width | `number` | Original image width |
| height | `number` | Original image height |
| words | `WordBox[]` | List of detected and translated words |

## Relationships
- A **Session** manages the lifecycle of processing one **Episode Payload**.
- An **Episode Payload** consists of multiple **Image Results**.
- Each **Image Result** contains many **Word Boxes**.

## Validation Rules
- `imageIndex` must be non-negative and sequential.
- Coordinates (`x`, `y`, `width`, `height`) must be relative to the image size for responsive rendering.
- `totalImages` must be greater than zero.
