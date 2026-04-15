# API Contract: v1 (Project Foundation)

## Base URL
`http://localhost:3000/api/v1`

## Endpoints

### 1. Prepare Session
Creates a new processing session for an episode.

- **Method**: `POST`
- **Path**: `/episodes/prepare`
- **Request Body**:
  ```json
  {
    "episodeUrl": "string",
    "sourceLanguage": "string",
    "targetLanguage": "string",
    "totalImages": "number"
  }
  ```
- **Response Body (201 Created)**:
  ```json
  {
    "sessionId": "string",
    "status": "string"
  }
  ```

### 2. Upload Chunk
Uploads a batch of images for processing.

- **Method**: `POST`
- **Path**: `/episodes/:sessionId/chunks`
- **Request Body**:
  ```json
  {
    "chunkIndex": "number",
    "totalChunks": "number",
    "images": [
      {
        "imageIndex": "number",
        "data": "string" (base64 or URL)
      }
    ]
  }
  ```
- **Response Body (202 Accepted)**:
  ```json
  {
    "accepted": "boolean",
    "chunkIndex": "number"
  }
  ```

### 3. Check Status
Polls for processing progress.

- **Method**: `GET`
- **Path**: `/episodes/:sessionId/status`
- **Response Body (200 OK)**:
  ```json
  {
    "status": "string",
    "progress": "number",
    "totalImages": "number",
    "processedImages": "number"
  }
  ```

### 4. Get Result
Retrieves the final processed results.

- **Method**: `GET`
- **Path**: `/episodes/:sessionId/result`
- **Response Body (200 OK)**:
  ```json
  {
    "status": "string",
    "images": "ImageResult[]"
  }
  ```
