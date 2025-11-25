export enum DressSize {
  S = 'S',
  M = 'M',
  L = 'L'
}

export enum DressColor {
  BLUE = 'blue',
  RED = 'red',
  YELLOW = 'yellow'
}

export interface DressOption {
  id: DressColor;
  name: string;
  imageSrc: string; // Placeholder path
  description: string;
  promptDescription: string; // Detailed description for the AI
}

export enum AppStep {
  HERO = 'HERO',
  UPLOAD = 'UPLOAD',
  CONFIG = 'CONFIG',
  GENERATING_PREVIEW = 'GENERATING_PREVIEW',
  PREVIEW_REVIEW = 'PREVIEW_REVIEW',
  GENERATING_VIDEO = 'GENERATING_VIDEO',
  COMPLETED = 'COMPLETED'
}

export interface TryOnState {
  step: AppStep;
  userImage: File | null;
  userImagePreview: string | null;
  selectedSize: DressSize | null;
  selectedDress: DressColor | null;
  generatedImage: string | null; // Base64
  generatedVideoUrl: string | null;
  error: string | null;
}