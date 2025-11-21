
import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  employee: string;
  timestamp: string;
  activityLevel: number;
  appName: string;
};

export const placeholderImages: ImagePlaceholder[] = data.placeholderImages;
