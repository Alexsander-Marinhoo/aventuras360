import data from '../data/images.json';

export type ImageName = keyof typeof data;
export type ImageMeta = { w: number; h: number; src: string; srcset: string; lqip: string };

export const images = data as Record<ImageName, ImageMeta>;
