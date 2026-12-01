import type { ImageMetadata } from 'astro';
import type { CatalogueObject, ObjectImageRef } from '../types/catalogue';

const assetModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/objects/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

export interface ResolvedObjectImage extends ObjectImageRef {
  image: ImageMetadata | null;
}

export function resolveObjectImages(object: CatalogueObject): ResolvedObjectImage[] {
  return object.images.map((ref) => {
    const key = `/src/assets/objects/${object.slug}/${ref.file}`;
    return { ...ref, image: assetModules[key]?.default ?? null };
  });
}
