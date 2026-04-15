export enum SessionStatus {
  PREPARING = 'PREPARING',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export interface WordBox {
  imageIndex: number;
  originalText: string;
  translatedText: string;
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
  pronunciationText: string;
  audioMode: 'browser_tts';
}

export interface EpisodePayload {
  sessionId: string;
  episodeUrl: string;
  languagePair: string;
  images: ImageResult[];
}

export interface ImageResult {
  imageIndex: number;
  width: number;
  height: number;
  words: WordBox[];
}

export interface ProcessingStatus {
  status: SessionStatus;
  progress: number;
  totalImages: number;
  processedImages: number;
}
