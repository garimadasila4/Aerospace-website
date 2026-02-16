export interface SequenceConfig {
  basePath: string;
  frameCount: number;
  extension?: string;
  padLength?: number;
}

export interface PreloaderState {
  images: HTMLImageElement[];
  isLoading: boolean;
  progress: number;
  error: Error | null;
}
